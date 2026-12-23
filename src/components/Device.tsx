import React from 'react'

const INK = '#0b2f47'
const BLUE = '#04446b'
const SKY = '#3e9bd2'
const PALE = '#d8ebf7'
const YELLOW = '#ffd800'
const RED = '#e01f1f'

/** The motorised valve that is the sign of the company's site, redrawn. 64 x 52. `light` is for dark backgrounds. */
export const Mark: React.FC<{ light?: boolean }> = ({ light }) => (
  <g stroke={light ? '#fff' : INK} strokeLinejoin="round" strokeWidth="3">
    <path d="M1.5 25.5h16v13h-16zM46.5 25.5h16v13h-16z" fill={YELLOW} />
    <path d="M32 14v6" fill="none" strokeWidth="6" />
    <path d="M17.5 1.5h29v6.5h-29z" fill={RED} />
    <path d="M17.5 8h29v6.5h-29z" fill={YELLOW} />
    <path d="M17.5 19.5h29v31h-29z" fill="#fff" />
    <path d="M17.5 19.5 46.5 50.5v-31L17.5 50.5z" fill={RED} />
  </g>
)

/** What is mounted for each service, drawn inside a wall plate of 96 x 96. */
const DEVICES: Record<string, React.ReactNode> = {
  priza: (
    <>
      <circle cx="48" cy="48" fill={PALE} r="30" stroke={BLUE} strokeWidth="3" />
      <circle cx="48" cy="48" fill="#fff" r="21" stroke={BLUE} strokeWidth="3" />
      <circle cx="38.5" cy="48" fill={INK} r="3.5" />
      <circle cx="57.5" cy="48" fill={INK} r="3.5" />
      <path d="M44 25h8v7h-8zM44 64h8v7h-8z" fill={YELLOW} stroke={BLUE} strokeWidth="2" />
    </>
  ),
  vana: (
    <g transform="translate(14 20) scale(1.0625)">
      <Mark />
    </g>
  ),
  casa: (
    <>
      <path d="M24 44v33h48V44" fill={PALE} stroke={BLUE} strokeLinejoin="round" strokeWidth="3" />
      <path d="M16 47 48 19l32 28" fill="none" stroke={BLUE} strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
      <path d="M32 50h12v11H32z" fill={YELLOW} stroke={BLUE} strokeWidth="2.5" />
      <path d="M52 52h12v25H52z" fill={BLUE} />
      <path d="M42 39.5a8.5 8.5 0 0 1 12 0" fill="none" stroke={RED} strokeLinecap="round" strokeWidth="3" />
      <circle cx="48" cy="43.5" fill={RED} r="2.4" />
    </>
  ),
  sirena: (
    <>
      <path d="M30 62V48a18 18 0 0 1 36 0v14z" fill={RED} stroke={INK} strokeLinejoin="round" strokeWidth="3" />
      <path d="M39 55v-7a9 9 0 0 1 6-8.5" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="3" />
      <path d="M23 62h50v12H23z" fill={BLUE} stroke={INK} strokeLinejoin="round" strokeWidth="3" />
      <path d="M48 23v-7M28.5 31l-5-5M67.5 31l5-5M22 48h-7M74 48h7" fill="none" stroke={SKY} strokeLinecap="round" strokeWidth="4" />
    </>
  ),
  camera: (
    <>
      <path d="M79 25v34M79 53H61V44" fill="none" stroke={INK} strokeLinecap="square" strokeWidth="5" />
      <path d="m18 33 50-6 2 17-50 6z" fill={SKY} stroke={INK} strokeLinejoin="round" strokeWidth="3" />
      <path d="m13 27 58-7 .8 7L13.8 34z" fill={BLUE} />
      <path d="m18 33 9-1 2 17-9 1z" fill={YELLOW} stroke={INK} strokeLinejoin="round" strokeWidth="3" />
      <path d="M17 56 33 76M17 56v20" fill="none" stroke={SKY} strokeDasharray="1 7" strokeLinecap="round" strokeWidth="3.5" />
    </>
  ),
  cititor: (
    <>
      <path d="M24 17h32v52H24z" fill={BLUE} stroke={INK} strokeLinejoin="round" strokeWidth="3" />
      <path d="M31 24h18v6H31z" fill={YELLOW} />
      <path d="M34 39h.01M40 39h.01M46 39h.01M34 47h.01M40 47h.01M46 47h.01M34 55h.01M40 55h.01M46 55h.01" stroke="#fff" strokeLinecap="round" strokeWidth="4.5" />
      <g transform="rotate(-10 62 66)">
        <path d="M44 55h36v23H44z" fill="#fff" stroke={INK} strokeLinejoin="round" strokeWidth="3" />
        <path d="M44 60h36v5H44z" fill={SKY} />
        <path d="M50 71h11" stroke={INK} strokeLinecap="round" strokeWidth="2.5" />
      </g>
    </>
  ),
  fum: (
    <>
      <path d="M17 19h62" stroke={INK} strokeLinecap="round" strokeWidth="4" />
      <path d="M24 21h48v9H24z" fill={BLUE} />
      <path d="M28 30h40l-6 14H34z" fill={PALE} stroke={BLUE} strokeLinejoin="round" strokeWidth="3" />
      <circle cx="48" cy="37" fill={RED} r="3.5" />
      <path d="M34 78c-6-8 6-11 0-20M48 80c-6-8 6-13 0-24M62 78c-6-8 6-11 0-20" fill="none" stroke={SKY} strokeLinecap="round" strokeWidth="4" />
    </>
  ),
}

export const Device: React.FC<{ name: string }> = ({ name }) => {
  if (!DEVICES[name]) throw new Error(`content/globals/services.json: no drawing named "${name}"`)
  return (
    <svg aria-hidden="true" className="plate" viewBox="0 0 96 96">
      {DEVICES[name]}
    </svg>
  )
}
