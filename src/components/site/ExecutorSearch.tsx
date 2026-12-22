'use client'
import React, { useEffect, useMemo, useState } from 'react'

import type { Court, Executor, Labelled } from './content'
import { findPlaces, fold, spellings } from './search'
import { Portrait } from './Portrait'
import { Mail, nb } from './ui'

const tel = (n: string) => `tel:+4${n.replace(/ /g, '')}`
const isFax = (p: Labelled) => p.label.startsWith('Fax')

/** Bailiffs in office by locality, court or name. The address keeps the search, so it can be shared. */
export const ExecutorSearch: React.FC<{ executors: Executor[]; courts: Court[]; phone: string }> = ({
  executors,
  courts,
  phone,
}) => {
  const [q, setQ] = useState('')
  const [slug, setSlug] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setQ(p.get('q') ?? '')
    const c = p.get('judecatorie') ?? ''
    setSlug(courts.some((x) => x.slug === c) ? c : '')
  }, [courts])

  const update = (nq: string, ns: string) => {
    setQ(nq)
    setSlug(ns)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (ns) p.set('judecatorie', ns)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const bySlug = useMemo(() => new Map(courts.map((c) => [c.slug, c])), [courts])
  const { found, places, empty } = useMemo(() => {
    const inCourt = (s: string) => !slug || s === slug
    const places = findPlaces(courts, q).filter((p) => inCourt(p.court.slug))
    const words = fold(q).split(' ').filter(Boolean)
    const found = executors.filter((e) => {
      if (!inCourt(e.court)) return false
      if (places.some((p) => p.court.slug === e.court)) return true
      const text = [fold([e.name, e.office, e.address].join(' ')), ...spellings(bySlug.get(e.court)!.name)].join(' ')
      return words.every((w) => ` ${text}`.includes(` ${w}`))
    })
    const asked = places.length ? [...new Set(places.map((p) => p.court))] : slug && !words.length ? [bySlug.get(slug)!] : []
    return { found, places, empty: asked.filter((c) => !executors.some((e) => e.court === c.slug)) }
  }, [executors, courts, bySlug, q, slug])

  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Localitate sau nume
          <input
            type="search"
            value={q}
            placeholder="de exemplu Iernut sau Reghin"
            onChange={(e) => update(e.target.value, slug)}
          />
        </label>
        <label>
          Judecătorie
          <select value={slug} onChange={(e) => update(q, e.target.value)}>
            <option value="">Toate judecătoriile</option>
            {(['Mureș', 'Harghita'] as const).map((county) => (
              <optgroup key={county} label={`Județul ${county}`}>
                {courts
                  .filter((c) => c.county === county)
                  .map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        {(q || slug) && (
          <button type="button" className="button button--line" onClick={() => update('', '')}>
            Șterge filtrele
          </button>
        )}
      </form>
      <div aria-live="polite">
        {places.length > 0 && (
          <ul className="places">
            {places.slice(0, 6).map((p) => (
              <li key={p.name + p.court.slug}>
                <strong>{p.name}</strong>: Judecătoria {p.court.name}
              </li>
            ))}
            {places.length > 6 && <li>și alte {places.length - 6} localități</li>}
          </ul>
        )}
        {empty.map((c) => (
          <p key={c.slug} className="notice">
            <strong>Judecătoria {c.name}:</strong> lista Camerei nu arată niciun executor în funcție. Întreabă
            secretariatul Camerei la <a href={tel(phone)}>{nb(phone)}</a>.
          </p>
        ))}
        <p className="count">
          {found.length === 0
            ? empty.length
              ? ''
              : `Niciun rezultat. Verifică scrierea, alege judecătoria din listă sau întreabă secretariatul Camerei la ${nb(phone)}.`
            : found.length === 1
              ? '1 executor judecătoresc'
              : `${found.length}${found.length > 19 ? ' de' : ''} executori judecătorești`}
        </p>
      </div>
      <ul className="cards executors">
        {found.map((e) => (
          <li key={e.id} className="card executor" id={e.slug}>
            <Portrait name={e.name} image={e.photo} sizes="96px" />
            <div>
              <h2>{nb(e.name)}</h2>
              <p className="executor__court">Judecătoria {bySlug.get(e.court)!.name}</p>
            </div>
            <div className="executor__more">
              <p>
                {e.office && (
                  <>
                    {nb(e.office)}
                    <br />
                  </>
                )}
                {nb(e.address)}
              </p>
              <p>
                {e.phones.map((p) => (
                  <React.Fragment key={p.number}>
                    {p.label} {isFax(p) ? nb(p.number) : <a href={tel(p.number)}>{nb(p.number)}</a>}
                    <br />
                  </React.Fragment>
                ))}
              </p>
              <p>
                {e.emails.map((m) => (
                  <React.Fragment key={m}>
                    <Mail to={m} />
                    <br />
                  </React.Fragment>
                ))}
                {e.site && (
                  <a href={e.site.href} rel="noopener">
                    {e.site.label}
                    <span aria-hidden="true">&nbsp;↗</span>
                    <span className="sr-only"> (pe alt site)</span>
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
