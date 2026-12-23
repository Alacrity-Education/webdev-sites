import React from 'react'
import type { Hero } from '@/types'

/** One drawing for the whole site (public/cladire.svg): a building with a guard at the door and a
 *  climber washing the windows, one for each department. Inner pages show a part of it. */
const VIEW = { cladire: '0 0 600 660', paza: '0 489 594 171', curatenie: '176 264 418 188' }

export const Drawing: React.FC<{ scene: NonNullable<Hero['scene']> }> = ({ scene }) => (
  <svg aria-hidden="true" className={`drawing drawing-${scene}`} viewBox={VIEW[scene]}>
    <use href="/cladire.svg#s" />
  </svg>
)
