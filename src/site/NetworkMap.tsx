'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { COUNTY, MAP_H, MAP_W, RIVERS } from './countyMap'
import type { Location } from './types'

/**
 * Harta județului: conturul și râurile sunt SVG, iar locurile sunt linkuri HTML
 * așezate procentual peste el, ca textul să rămână lizibil la orice lățime.
 */
export const NetworkMap: React.FC<{
  locations: Location[]
  active?: string
  compact?: boolean
}> = ({ locations, active, compact }) => {
  const [hover, setHover] = useState<string | null>(null)
  const shown = locations.find((l) => l.slug === hover)

  return (
    <div className={compact ? 'map map-compact' : 'map'}>
      <div className="map-plate" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true" focusable="false">
          <path className="map-county" d={COUNTY} />
          {Object.entries(RIVERS).map(([name, d]) => (
            <path key={name} className="map-river" d={d} pathLength={1} />
          ))}
        </svg>
        <ul>
          {locations.map((l) => (
            <li
              key={l.slug}
              className={`pin pin-${l.map.side}${l.slug === active ? ' is-active' : ''}${l.map.second ? ' pin-second' : ''}`}
              style={
                {
                  left: `${(l.map.x / MAP_W) * 100}%`,
                  top: `${(l.map.y / MAP_H) * 100}%`,
                  '--ly': `${l.map.ly ?? 0}px`,
                } as React.CSSProperties
              }
            >
              <Link
                href={`/muzee/${l.slug}`}
                aria-current={l.slug === active ? 'page' : undefined}
                aria-label={`${l.name}, ${l.place}`}
                onMouseEnter={() => setHover(l.slug)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(l.slug)}
                onBlur={() => setHover(null)}
              >
                <span className="pin-eye" />
                <span className="pin-label">
                  <b>{l.map.second ? '' : l.place}</b> <span>{l.mapName}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {!compact && (
          <div className={shown ? 'map-card is-shown' : 'map-card'} aria-hidden="true">
            {shown && (
              <>
                {shown.image && <img src={shown.image.url ?? ''} alt="" />}
                <p>{shown.name}</p>
              </>
            )}
          </div>
        )}
      </div>
      <p className="map-credit">
        Contur și râuri: ©{' '}
        <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
      </p>
    </div>
  )
}
