'use client'

import React, { useRef, useState } from 'react'

import { ParkMap, type View } from './ParkMap'
import type { Trail } from './types'
import { markLabel, Rich, Waymark } from './ui'

const viewOf = (t: Trail): View => (t.area === 'Măgura-Zboiu' ? 'est' : 'centru')

/** The list of trails next to a map; choosing one shows it on the map. */
export const TrailExplorer: React.FC<{ trails: Trail[] }> = ({ trails }) => {
  const [active, setActive] = useState<string | null>(null)
  const [view, setView] = useState<View>('centru')
  const map = useRef<HTMLDivElement>(null)

  const pick = (t: Trail) => {
    if (active === t.key) return setActive(null)
    setActive(t.key)
    setView(viewOf(t))
    // On phones the map is above the list, out of sight.
    if (map.current && map.current.getBoundingClientRect().bottom < 120)
      map.current.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="explorer">
      <div className="explorer-map" ref={map}>
        <ParkMap
          active={active}
          onPick={(key) => {
            const t = trails.find((x) => x.key === key)
            if (t) pick(t)
          }}
          onView={(v) => {
            setView(v)
            setActive(null)
          }}
          start="centru"
          trails={trails}
          view={view}
        />
      </div>
      <ol className="trail-list">
        {trails.map((t) => (
          <li data-active={active === t.key || undefined} id={t.key} key={t.id}>
            <Waymark mark={t.mark} size={48} />
            <div>
              <h3>{t.name}</h3>
              <p className="meta">
                {[t.length, t.time, t.area].filter(Boolean).join(' · ')}
                {!t.length && (
                  <>
                    {' '}
                    <mark className="placeholder">De completat: lungimea și durata</mark>
                  </>
                )}
              </p>
              <p>
                Marcaj: {markLabel(t.mark)}. De văzut: {t.sights.join(', ')}.
                {t.rest && ` Popas: ${t.rest}.`}
              </p>
              {t.route && <p className="route">{t.route}</p>}
              {t.note && (
                <p>
                  <Rich text={t.note} />
                </p>
              )}
              {t.path && (
                <button
                  aria-pressed={active === t.key}
                  className="text-btn"
                  onClick={() => pick(t)}
                  type="button"
                >
                  {active === t.key ? 'Arată toate traseele' : 'Arată pe hartă'}
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
