'use client'
import React, { useState } from 'react'
import type { Make } from '@/types'
import { modelHref, plain } from '@/utilities/catalog'

const flat = (s: string) => plain(s).replace(/[^a-z0-9]/g, '')

/** The models of one make, series by series, with a box that narrows them down. */
export const Models: React.FC<{ make: Pick<Make, 'name' | 'series'> }> = ({ make }) => {
  const [q, setQ] = useState('')
  const w = flat(q)
  const rows = make.series
    .map((s) => ({ ...s, m: !w || flat(s.t).includes(w) ? s.m : s.m.filter(([n]) => flat(n).includes(w)) }))
    .filter((s) => s.m.length)
  const long = make.series.reduce((n, s) => n + s.m.length, 0) > 25
  return (
    <>
      {long && (
        <div className="filter">
          <label htmlFor="f">Filtrați modelele {make.name}</label>
          <input autoComplete="off" id="f" onChange={(e) => setQ(e.target.value)} placeholder={`de exemplu: ${make.series[0]!.m[0]![0]}`} type="search" value={q} />
          <p aria-live="polite">{w && !rows.length ? 'Niciun model cu acest nume.' : ''}</p>
        </div>
      )}
      <div className="rows">
        {rows.map((s, i) => (
          <section className="row" key={s.t + i}>
            <h2>{s.t}</h2>
            <ul className="models">
              {s.m.map((m) => (
                <li key={m[1]}>
                  <a href={modelHref(m)}>{m[0]}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
