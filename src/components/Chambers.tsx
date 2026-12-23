import React from 'react'

/** Simple diagram of a profile: its depth to scale (3 units for a millimetre) and the number of chambers one behind
 *  the other. The chambers are drawn equal because their real shapes are not published. */
export const Chambers: React.FC<{ depth: number; chambers: number }> = ({ depth, chambers }) => {
  const w = depth * 3
  const cell = (w - 6) / chambers
  return (
    <svg aria-label={`Schemă: profil cu ${chambers} camere, adânc de ${depth} mm`} className="chambers" role="img" viewBox="0 0 216 112">
      <rect className="ch-wall" height="72" rx="4" width={w} x="3" y="3" />
      {Array.from({ length: chambers }, (_, i) => (
        <rect className="ch-air" height="62" key={i} rx="2" width={cell - 4} x={3 + 3 + i * cell + 2} y="8" />
      ))}
      <path className="ch-dim" d={`M3 84v12M${w + 3} 84v12M3 90H${w + 3}`} />
      <text x={w / 2 + 3} y="110" textAnchor="middle">
        {depth} mm
      </text>
    </svg>
  )
}
