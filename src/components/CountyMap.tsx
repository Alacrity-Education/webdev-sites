import type { CSSProperties } from 'react'

import { COUNTY, MAP_H, MAP_W, RIVERS } from '@/site/countyMap'
import type { Location } from '@/site/data'

/** Pozițiile sunt la nivel de localitate, calculate din coordonatele OpenStreetMap. */
const PINS: { place: string; x: number; y: number; side: 'left' | 'right'; dy?: number; big?: boolean }[] = [
  { place: 'Bujoreni', x: 483.8, y: 392.4, side: 'right', dy: -8 },
  { place: 'Râmnicu Vâlcea', x: 483.4, y: 424, side: 'right', dy: 6, big: true },
  { place: 'Costești', x: 304.8, y: 376.2, side: 'right', dy: -13 },
  { place: 'Măldărești', x: 266.7, y: 411.1, side: 'left' },
  { place: 'Băile Govora', x: 371.7, y: 443.8, side: 'left', dy: 10 },
  { place: 'Drăgășani', x: 421.6, y: 801.6, side: 'right' },
]

/** Harta județului: conturul e SVG, iar locurile sunt linkuri HTML, ca textul să rămână lizibil. */
export const CountyMap = ({ locations }: { locations: Location[] }) => (
  <figure className="map">
    <div className="map-plate" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true" focusable="false">
        <path className="map-county" d={COUNTY} />
        <clipPath id="contur-judet"><path d={COUNTY} /></clipPath>
        <path className="map-river" d={RIVERS} clipPath="url(#contur-judet)" />
      </svg>
      <ul>
        {PINS.map((p) => {
          const here = locations.filter((l) => l.place === p.place)
          const one = here.length === 1
          return (
            <li
              key={p.place}
              className={`pin pin-${p.side}`}
              data-big={p.big}
              style={{ left: `${(p.x / MAP_W) * 100}%`, top: `${(p.y / MAP_H) * 100}%`, '--dy': `${p.dy ?? 0}px` } as CSSProperties}
            >
              <a href={one ? `/muzee/${here[0]!.slug}` : '/muzee#ramnicu'} title={here.map((l) => l.name).join(', ')}>
                {p.place}
                {!one && <span className="pin-count"> {here.length} muzee</span>}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
    <figcaption>
      Contur și râuri: © <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
    </figcaption>
  </figure>
)
