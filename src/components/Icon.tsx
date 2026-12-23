import React from 'react'

const BLUE = '#000071'
const ORANGE = '#f26a00'

/** One product of each group, drawn simply: triangle, transport plate, cone, vest. */
const DRAWINGS = {
  masina: (
    <>
      <path d="M48 12 88 82H8z" fill={ORANGE} stroke={ORANGE} strokeLinejoin="round" strokeWidth="8" />
      <path d="M48 36 67 70H29z" fill="#fff" />
    </>
  ),
  transport: (
    <>
      <rect fill={BLUE} height="60" rx="5" width="84" x="6" y="18" />
      <path d="M11 23h74v23H11zM11 50h74v23H11z" fill={ORANGE} />
    </>
  ),
  drum: (
    <>
      <path d="M41 10h14l20 66H21z" fill={ORANGE} />
      <path d="M36.500 25h23l4.800 16H31.700zM28.700 51h38.600l4.600 15H24.100z" fill="#fff" />
      <rect fill={BLUE} height="10" rx="2" width="76" x="10" y="76" />
    </>
  ),
  munca: (
    <>
      <path d="M24 10h13c2 12 6 20 11 24 5-4 9-12 11-24h13c0 14 3 22 12 27v49H12V37c9-5 12-13 12-27z" fill={ORANGE} />
      <path d="M12 50h72v9H12zM12 67h72v9H12z" fill="#fff" />
      <path d="M46.500 34h3v52h-3z" fill={BLUE} />
    </>
  ),
}
export type IconName = keyof typeof DRAWINGS

export const Icon: React.FC<{ name: IconName }> = ({ name }) => (
  <svg aria-hidden="true" className="icon" viewBox="0 0 96 96">
    {DRAWINGS[name]}
  </svg>
)
