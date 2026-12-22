import Link from 'next/link'
import React from 'react'

import { COUNTY, MAP_H, MAP_W, RIVERS } from './countyMap'
import type { Location } from './types'

/**
 * Harta județului: conturul și râurile sunt SVG, iar locurile sunt linkuri HTML
 * așezate procentual peste el, ca textul să rămână lizibil la orice lățime.
 */
export const NetworkMap: React.FC<{ locations: Location[] }> = ({ locations }) => (
  <div className="map">
    <div className="map-plate" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true" focusable="false">
        <path className="map-county" d={COUNTY} />
        {Object.entries(RIVERS).map(([name, d]) => (
          <path key={name} className="map-river" d={d} />
        ))}
      </svg>
      <ul>
        {locations
          .filter((l) => !l.map.second)
          .map((l) => (
            <li
              key={l.slug}
              className={`pin pin-${l.map.side}`}
              style={
                {
                  left: `${(l.map.x / MAP_W) * 100}%`,
                  top: `${(l.map.y / MAP_H) * 100}%`,
                  '--ly': `${l.map.ly ?? 0}px`,
                } as React.CSSProperties
              }
            >
              <Link href={`/muzee/${l.slug}`} aria-label={`${l.place}: ${l.name}`}>
                <span className="pin-eye" />
                <span className="pin-label">{l.place}</span>
              </Link>
            </li>
          ))}
      </ul>
    </div>
    <p className="note">
      Contur și râuri: ©{' '}
      <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
    </p>
  </div>
)
