'use client'
import React, { useMemo, useState } from 'react'

import type { Court } from './content'
import { findPlaces } from './search'
import { nb, Phones } from './ui'

type Named = { name: string; slug: string }
/** `executors` carry no mention in the Chamber's list; `suspended` are listed as suspended there. */
export type CourtRow = Court & { executors: Named[]; suspended: Named[] }

const ExecutorLinks: React.FC<{ items: Named[] }> = ({ items }) =>
  items.map((e, i) => (
    <React.Fragment key={e.slug}>
      {i > 0 && ', '}
      <a href={`/executori#${e.slug}`}>{e.name}</a>
    </React.Fragment>
  ))

/** The localities of each court. Typing a locality leaves only its court and marks the name. */
export const CourtList: React.FC<{ courts: CourtRow[] }> = ({ courts }) => {
  const [q, setQ] = useState('')
  const places = useMemo(() => findPlaces(courts, q), [courts, q])
  const on = places.length > 0
  const hit = (c: Court, n: string) => on && places.some((p) => p.court.slug === c.slug && p.name === n)
  const shown = q.trim().length > 1 ? courts.filter((c) => places.some((p) => p.court.slug === c.slug)) : courts
  const names = (c: Court, list: string[]) =>
    list.map((n, i) => (
      <React.Fragment key={n}>
        {i > 0 && ', '}
        {hit(c, n) ? <mark>{n}</mark> : n}
      </React.Fragment>
    ))
  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Localitate
          <input
            type="search"
            value={q}
            placeholder="de exemplu Rucăr sau Băbeni"
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </form>
      <p className="count" aria-live="polite">
        {shown.length === 0
          ? 'Localitatea nu apare în listă. Verifică scrierea sau întreabă Camera.'
          : shown.length === 1
            ? `Judecătoria ${shown[0]!.name}`
            : `${shown.length} judecătorii`}
      </p>
      <div className="rows">
        {shown.map((c) => (
          <article key={c.slug} className="row" id={c.slug}>
            <div>
              <h2 className="row__title">Judecătoria {c.name}</h2>
              <p className="small">Județul {c.county}</p>
              <p className="row__contact">
                {nb(c.address)}
                <br />
                <Phones items={c.phones} />
              </p>
            </div>
            <div className="prose">
              <p>
                <strong>{c.towns.length > 1 ? 'Orașe:' : 'Oraș:'}</strong> {names(c, c.towns)}
              </p>
              <p>
                <strong>Comune:</strong> {names(c, c.communes)}
              </p>
              <p>
                <strong>Executori în lista Camerei:</strong>{' '}
                {c.executors.length === 0
                  ? 'niciunul'
                  : c.executors.length > 4
                    ? <a href={`/executori?judecatorie=${c.slug}`}>vezi cei {c.executors.length} executori</a>
                    : <ExecutorLinks items={c.executors} />}
              </p>
              {c.suspended.length > 0 && (
                <p>
                  <strong>Cu activitatea suspendată:</strong> <ExecutorLinks items={c.suspended} />
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
