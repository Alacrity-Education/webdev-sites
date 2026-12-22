'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import type { Location } from './types'

/** Lista completă, cu filtru după temă. Fără JavaScript se văd toate locurile. */
export const LocationList: React.FC<{ locations: Location[] }> = ({ locations }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const themes = [...new Set(locations.flatMap((l) => l.themes))]
  const shown = theme ? locations.filter((l) => l.themes.includes(theme)) : locations
  const areas = [...new Set(shown.map((l) => l.area))]

  return (
    <section className="wrap loclist">
      <div className="filter" role="group" aria-label="Filtrează după temă">
        <button type="button" aria-pressed={theme === null} onClick={() => setTheme(null)}>
          Toate
        </button>
        {themes.map((t) => (
          <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="count" aria-live="polite">
        {shown.length === 1 ? 'Un loc' : `${shown.length} locuri`}
        {theme && ` la tema „${theme}”`}
      </p>
      {areas.map((a) => (
        <section key={a} className="area">
          <h2>{a}</h2>
          <ul>
            {shown
              .filter((l) => l.area === a)
              .map((l) => (
                <li key={l.slug} className="row">
                  {l.image ? (
                    <img
                      src={l.image.url ?? ''}
                      alt=""
                      width={l.image.width ?? undefined}
                      height={l.image.height ?? undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="row-noimg">Fotografie de completat</span>
                  )}
                  <div className="row-main">
                    <h3>
                      <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
                    </h3>
                    <p className="place">{l.placeLong ?? l.place}</p>
                    <p>{l.lead}</p>
                  </div>
                  <dl className="row-facts">
                    <div>
                      <dt>Program</dt>
                      <dd>vara 10–18, iarna 9–17</dd>
                    </div>
                    <div>
                      <dt>Lunea</dt>
                      <dd>{l.closedMonday ? 'închis' : 'de confirmat'}</dd>
                    </div>
                    <div>
                      <dt>Telefon</dt>
                      <dd>{l.phone}</dd>
                    </div>
                  </dl>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </section>
  )
}
