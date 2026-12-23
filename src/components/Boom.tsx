import React from 'react'

/** The floating boom from the firm's photos, stretched from one edge of the screen to the other.
 *  The water below it takes the colour of the next section. */
export const Boom: React.FC<{ water: 'pale' | 'navy' }> = ({ water }) => {
  const line = 'M-20 12C300 78 620 74 900 46S1300 4 1460 20'
  return (
    <svg aria-hidden="true" className={`boom boom-${water}`} preserveAspectRatio="none" viewBox="0 0 1440 80">
      <path className="boom-water" d={`${line}V81H-20z`} />
      <path className="boom-rope" d={line} />
      <path className="boom-floats" d={line} />
    </svg>
  )
}
