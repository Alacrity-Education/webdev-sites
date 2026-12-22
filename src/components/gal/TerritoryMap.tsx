import React from 'react'

import { BOTOSANI, MAP, PLACES, SEAT, SIRET } from './territory'

/** Label positions, set by eye where the middle of the shape is not the best place. */
const NUDGE: Record<string, [number, number]> = {
  blandesti: [-22, 0],
  cosula: [14, 14],
  cristesti: [-14, -8],
  liteni: [-22, 0],
}

/** The 14 localities, the Siret and the seat at Vorona. */
export const TerritoryMap: React.FC = () => (
  <figure className="map">
    <svg
      viewBox={`0 0 ${MAP.width} ${MAP.height}`}
      role="img"
      aria-label={`Harta teritoriului GAL: ${PLACES.map((p) => p.name).join(', ')}. Sediul este la Vorona.`}
    >
      {PLACES.map((p) => (
        <path key={p.slug} className="map__place" d={p.d} />
      ))}
      <path className="map__river" d={SIRET} />
      <circle className="map__city" cx={BOTOSANI[0]} cy={BOTOSANI[1]} r="9" />
      <text className="map__city-name" x={BOTOSANI[0]} y={BOTOSANI[1]! - 20}>
        Botoșani
      </text>
      <circle className="map__seat" cx={SEAT[0]} cy={SEAT[1]} r="12" />
      {PLACES.map((p) => {
        const [dx, dy] = NUDGE[p.slug] ?? [0, 0]
        return (
          <text key={p.slug} x={p.x + dx} y={p.y + dy + (p.slug === 'vorona' ? 44 : 0)}>
            {p.name}
          </text>
        )
      })}
    </svg>
    <figcaption>
      <span className="map__key map__key--seat" aria-hidden="true" /> Sediul GAL, la Vorona.{' '}
      <span className="map__key map__key--river" aria-hidden="true" /> Râul Siret. Hartă: ©{' '}
      <a href="https://www.openstreetmap.org/copyright" rel="noopener">
        contribuitorii OpenStreetMap
      </a>
    </figcaption>
  </figure>
)
