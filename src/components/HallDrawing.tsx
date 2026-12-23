'use client'
import React, { useState } from 'react'
import { GROUND, HALL, type Part, VIEW } from './hall'

/** The five parts the company names for a hall, in its own order, which is also the order of assembly. */
const PARTS: { id: Part; label: string }[] = [
  { id: 'stalpi', label: 'Stâlpi' },
  { id: 'grinzi', label: 'Grinzi' },
  { id: 'ferme', label: 'Ferme' },
  { id: 'pane', label: 'Pane' },
  { id: 'inchideri', label: 'Închideri' },
]

/** A hall drawn from its parts. Choosing a part colours it in the drawing. */
export function HallDrawing() {
  const [on, setOn] = useState<Part>('inchideri')
  return (
    <figure className="hall">
      <svg aria-label="Desen al unei hale metalice: stâlpi, grinzi, ferme, pane și închideri" role="img" viewBox={VIEW}>
        <path className="ground" d={GROUND} />
        {HALL.map((s, i) => (
          <path
            className={`part part-${s.part}${s.part === on ? ' on' : ''}${s.seam ? ' seam' : ''}${s.shade ? ' shade' : ''}`}
            d={s.d}
            key={i}
            strokeWidth={s.w}
          />
        ))}
      </svg>
      <figcaption>
        <span className="hall-label" id="hall-label">Părțile unei hale, desen orientativ:</span>
        <span aria-labelledby="hall-label" className="hall-parts" role="group">
          {PARTS.map((p) => (
            <button aria-pressed={p.id === on} key={p.id} onClick={() => setOn(p.id)} type="button">
              {p.label}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  )
}
