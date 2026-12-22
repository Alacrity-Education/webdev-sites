import React from 'react'

import type { Commune } from '@/lib/content'

import { COUNTY, RIVER, SHAPES } from './map-shapes'

/** Label positions where the middle of the shape is not the best place. */
const AT: Record<string, [number, number]> = {
  cazasu: [599, 226],
  gemenele: [417, 212],
  'movila-miresii': [398, 268],
  'tudor-vladimirescu': [515, 252],
  traian: [470, 330],
  ianca: [308, 352],
  vadeni: [640, 146],
}

/** The nine member localities. Each one links to its description. */
export const TerritoryMap = ({ communes, whole = false }: { communes: Commune[]; whole?: boolean }) => (
  <figure className="map">
    <svg viewBox={whole ? '0 50 840 680' : '190 62 540 410'} role="group" aria-label="Harta localităților din GAL Terasa Brăilei">
      <path className="map__county" d={COUNTY} />
      <path className="map__river" d={RIVER} />
      {communes.map((c, i) => {
        const s = SHAPES[c.slug]!
        const [x, y] = AT[c.slug] ?? [s.x, s.y]
        const words = c.name.split(' ')
        return (
          <a key={c.slug} href={`/teritoriu#${c.slug}`} aria-label={`${c.town ? 'Orașul' : 'Comuna'} ${c.name}`}>
            <path className="map__shape" d={s.d} />
            <text className="map__name" x={x} y={y - (words.length - 1) * 5} aria-hidden="true">
              {words.map((w, j) => (
                <tspan key={w} x={x} dy={j ? 14 : 4}>
                  {w}
                </tspan>
              ))}
            </text>
            <text className="map__number" x={x} y={y + 9} aria-hidden="true">
              {i + 1}
            </text>
          </a>
        )
      })}
      <text className="map__city" x={655} y={whole ? 232 : 232} aria-hidden="true">
        Brăila
      </text>
      <text className="map__water" x={712} y={118} aria-hidden="true" transform="rotate(90 712 118)">
        Dunărea
      </text>
    </svg>
    <ol className="map__legend">
      {communes.map((c) => (
        <li key={c.slug}>
          <a href={`/teritoriu#${c.slug}`}>{c.name}</a>
        </li>
      ))}
    </ol>
    <figcaption>
      Schiță după{' '}
      <a href="https://www.galterasabrailei.ro/index.php/leader-2023-2027/sdl-2023-2027">harta publicată de GAL Terasa Brăilei</a>.
    </figcaption>
  </figure>
)
