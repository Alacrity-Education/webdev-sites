import React from 'react'

import { COMMUNES, MAP, RIVERS, SEAT } from './territory'

/** Label positions, set by eye where the middle of the shape is not the best place. */
const AT: Record<string, [number, number]> = {
  ceplenita: [835, 108],
  cotnari: [668, 238],
  harmanesti: [414, 408],
  lespezi: [106, 254],
  todiresti: [492, 296],
  'valea-seaca': [130, 402],
  vanatori: [336, 284],
}

const STAR = 'M0-13 3.1-4.2 12.4-4 5 1.6 7.6 10.5 0 5.2-7.6 10.5-5 1.6-12.4-4-3.1-4.2Z'

/** The seven communes. Each one links to its row on the territory page. */
export const TerritoryMap: React.FC<{ className?: string }> = ({ className = '' }) => (
  <figure className={`map ${className}`}>
    <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} role="group" aria-label="Harta teritoriului GAL Siret-Moldova">
      <g className="map__rivers" aria-hidden="true">
        <path d={RIVERS.siret} />
        <path d={RIVERS.bahlui} />
      </g>
      {COMMUNES.map((c) => (
        <a key={c.slug} href={`/teritoriul-gal#${c.slug}`} aria-label={`Comuna ${c.name}`}>
          <path className="map__commune" d={c.d} />
        </a>
      ))}
      <g className="map__rivers map__rivers--over" aria-hidden="true">
        <path d={RIVERS.siret} />
        <path d={RIVERS.bahlui} />
      </g>
      <g className="map__labels" aria-hidden="true">
        {COMMUNES.map((c) => {
          const [x, y] = AT[c.slug]!
          const words = c.name.split(' ')
          return (
            <text key={c.slug} x={x} y={y}>
              {words.map((w, i) => (
                <tspan key={w} x={x} dy={i ? '1.05em' : 0}>
                  {w}
                </tspan>
              ))}
            </text>
          )
        })}
      </g>
      <path className="map__star" d={STAR} transform={`translate(${SEAT.x} ${SEAT.y}) scale(1.5)`} aria-hidden="true" />
    </svg>
    <figcaption>
      <svg className="map__key" viewBox="-14 -14 28 28" aria-hidden="true">
        <path className="map__star" d={STAR} />
      </svg>{' '}
      Sediul GAL, la Lespezi. Hartă: ©{' '}
      <a href="https://www.openstreetmap.org/copyright" rel="noopener">
        contribuitorii OpenStreetMap
      </a>
    </figcaption>
  </figure>
)
