'use client'
import React, { useEffect, useState } from 'react'
import type { TestGroup } from '@/types'
import { alternatives, count, fold } from '@/utilities/text'
import { tel } from '@/utilities/phone'
import { PriceRows } from './PriceRows'

/** The list of tests, filtered by text. The address keeps the search, so it can be shared. */
export const TestSearch: React.FC<{ groups: TestGroup[]; example: string; phone: string }> = ({ groups, example, phone }) => {
  const [q, setQ] = useState('')
  useEffect(() => setQ(new URLSearchParams(window.location.search).get('q') ?? ''), [])
  const update = (value: string) => {
    setQ(value)
    window.history.replaceState(window.history.state, '', window.location.pathname + (value.trim() ? `?q=${encodeURIComponent(value.trim())}` : ''))
  }
  const words = fold(q).split(/\s+/).filter(Boolean)
  const found = groups
    .map((g) => ({
      ...g,
      tests: g.tests.filter((t) => {
        const text = fold(`${t.name} ${t.note ?? ''} ${g.name}`)
        return words.every((w) => alternatives(w).some((a) => text.includes(a)))
      }),
    }))
    .filter((g) => g.tests.length)
  const n = found.reduce((sum, g) => sum + g.tests.length, 0)

  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="t-q">Căutați o analiză</label>
        <input id="t-q" onChange={(e) => update(e.target.value)} placeholder={`de exemplu ${example}`} type="search" value={q} />
      </form>
      <p aria-live="polite" className="result-count">
        {q.trim() && <strong>{n ? count(n, 'analiză găsită', 'analize găsite') : 'Nicio analiză găsită.'}</strong>}
      </p>
      {!n && (
        <p>
          Încercați alt cuvânt sau întrebați la telefon, <a href={tel(phone)}>{phone}</a>.{' '}
          <button className="as-link" onClick={() => update('')} type="button">
            Arătați toată lista
          </button>
        </p>
      )}
      <div className="price-groups">
        {found.map((g) => (
          <section className="price-group" id={g.id} key={g.id}>
            <h2>{g.name}</h2>
            <PriceRows items={g.tests} />
          </section>
        ))}
      </div>
    </>
  )
}
