import React from 'react'

const S = '#5d666f' // steel
const D = '#2f353b' // dark steel
const L = '#c3cad0' // light steel
const R = '#c9243c' // the part itself

const at = (n: number, r: number, off = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = off + (i * 2 * Math.PI) / n
    return [(60 + r * Math.cos(a)).toFixed(2), (60 + r * Math.sin(a)).toFixed(2)] as const
  })

/** One plain drawing per product family, all from circles and straight lines, with the moving part in red. */
const DRAWINGS: Record<string, React.ReactNode> = {
  rulmenti: (
    <>
      <circle cx="60" cy="60" fill="none" r="47" stroke={S} strokeWidth="10" />
      <circle cx="60" cy="60" fill="none" r="22" stroke={D} strokeWidth="10" />
      {at(9, 34.5).map(([x, y]) => (
        <circle cx={x} cy={y} fill={R} key={x + y} r="7.5" />
      ))}
    </>
  ),
  curele: (
    <>
      <circle cx="37" cy="60" fill={S} r="24" />
      <circle cx="37" cy="60" fill="#fff" r="7" />
      <circle cx="95" cy="60" fill={D} r="13" />
      <circle cx="95" cy="60" fill="#fff" r="4.5" />
      <path d="M31.8 32.5L92 43.8A16.5 16.5 0 0 1 92 76.2L31.8 87.5A28 28 0 0 1 31.8 32.5Z" fill="none" stroke={R} strokeWidth="7" />
    </>
  ),
  simeringuri: (
    <>
      <circle cx="60" cy="60" fill="none" r="44" stroke={R} strokeWidth="16" />
      <circle cx="60" cy="60" fill="none" r="44" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
      <circle cx="60" cy="60" fill="none" r="32" stroke={D} strokeWidth="6" />
      <circle cx="60" cy="60" fill="none" r="32" stroke={L} strokeDasharray="2.6 2.4" strokeWidth="2" />
    </>
  ),
  loctite: (
    <>
      <path d="M55 8h10l3 20H52Z" fill={D} />
      <path d="M44 28h32v10H44Z" fill={S} />
      <path d="M36 44a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v62a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6Z" fill={R} />
      <path d="M36 58h48v34H36Z" fill="#fff" />
      <path d="M43 67h34M43 75h34M43 83h20" stroke={L} strokeWidth="3.5" />
    </>
  ),
  lanturi: (
    <>
      {[8, 58].map((x) => (
        <path d={`M${x + 13} 47h28a13 13 0 0 1 0 26h-28a13 13 0 0 1 0-26Z`} fill={S} key={x} />
      ))}
      <path d="M46 49.5h28a10.5 10.5 0 0 1 0 21H46a10.5 10.5 0 0 1 0-21Z" fill={D} />
      {[21, 48, 72, 99].map((x) => (
        <circle cx={x} cy="60" fill={x === 48 || x === 72 ? R : L} key={x} r="6" />
      ))}
    </>
  ),
}

export const FamilyIcon: React.FC<{ name: string }> = ({ name }) => (
  <svg aria-hidden="true" className="family-icon" viewBox="0 0 120 120">
    {DRAWINGS[name]}
  </svg>
)
