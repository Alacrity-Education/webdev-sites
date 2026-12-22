'use client'
import React, { useEffect, useMemo, useState } from 'react'

import type { Court, Executor } from './content'
import { findPlaces, fold, spellings } from './search'
import { Mail, nb, Phones, tel } from './ui'

/** The Chamber's list by locality, court or name. The address keeps the search, so it can be shared. */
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
  const counties = [...new Set(courts.map((c) => c.county))]
  const { found, places, empty } = useMemo(() => {
    const inCourt = (s: string) => !slug || s === slug
    const places = findPlaces(courts, q).filter((p) => inCourt(p.court.slug))
    const words = fold(q).split(' ').filter(Boolean)
    const found = executors.filter((e) => {
      if (!e.courts.some(inCourt)) return false
      if (places.some((p) => e.courts.includes(p.court.slug))) return true
      const names = e.courts.flatMap((s) => spellings(bySlug.get(s)?.name ?? ''))
      const text = [fold([e.name, e.address].join(' ')), ...names].join(' ')
      return words.every((w) => ` ${text}`.includes(` ${w}`))
    })
    const asked = places.length ? [...new Set(places.map((p) => p.court))] : slug && !words.length ? [bySlug.get(slug)!] : []
    // Ended and suspended last, so the first card is one the Chamber lists without a mention.
    found.sort((a, b) => Number(!!a.status) - Number(!!b.status))
    return { found, places, empty: asked.filter((c) => !executors.some((e) => !e.status && e.courts.includes(c.slug))) }
  }, [executors, courts, bySlug, q, slug])

  const ended = found.filter((e) => e.status).length

  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Localitate sau nume
          <input
            type="search"
            value={q}
            placeholder={`de exemplu ${counties.includes('Argeș') ? 'Mioveni' : 'Băbeni'}`}
            onChange={(e) => update(e.target.value, slug)}
          />
        </label>
        <label>
          Judecătorie
          <select value={slug} onChange={(e) => update(q, e.target.value)}>
            <option value="">Toate judecătoriile</option>
            {counties.map((county) => (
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
                <strong>{p.name}</strong>, jud. {p.court.county}: Judecătoria {p.court.name}
              </li>
            ))}
            {places.length > 6 && <li>și alte {places.length - 6} localități</li>}
          </ul>
        )}
        {empty.map((c) => (
          <p key={c.slug} className="notice">
            <strong>Judecătoria {c.name}:</strong> lista Camerei nu arată niciun executor activ. Întreabă
            Camera la <a href={tel(phone)}>{nb(phone)}</a>.
          </p>
        ))}
        <p className="count">
          {found.length === 0
            ? empty.length
              ? ''
              : `Niciun rezultat. Verifică scrierea, alege judecătoria din listă sau întreabă Camera la ${nb(phone)}.`
            : `${found.length}${found.length > 19 ? ' de' : ''} nume în listă${ended && found.length > 1 ? `, din care ${ended} cu activitatea încetată sau suspendată` : ''}`}
        </p>
      </div>
      <ul className="cards executors">
        {found.map((e) => (
          <li key={e.id} className="card executor" id={e.slug} data-status={e.status}>
            <h2>{nb(e.name)}</h2>
            <p className="executor__court">
              {e.courts.length > 1 ? 'Judecătoriile' : 'Judecătoria'}{' '}
              {e.courts.map((s) => bySlug.get(s)!.name).join(' și ')}
            </p>
            {e.status && <p className="executor__status">{e.status}</p>}
            {e.address && <p>{nb(e.address)}</p>}
            {e.phones.length > 0 && (
              <p>
                <Phones items={e.phones} />
              </p>
            )}
            {e.emails.length > 0 && (
              <p>
                {e.emails.map((m) => (
                  <React.Fragment key={m}>
                    <Mail to={m} />
                    <br />
                  </React.Fragment>
                ))}
              </p>
            )}
            {e.note && <p className="small">{nb(e.note)}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}
