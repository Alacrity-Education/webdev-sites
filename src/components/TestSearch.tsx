'use client'
import React, { useEffect, useState } from 'react'
import type { Test, TestGroup } from '@/types'
import { alternatives, count, fold } from '@/utilities/text'
import { tel } from '@/utilities/phone'

export const Price: React.FC<{ test: Test; phone: string }> = ({ test, phone }) =>
  test.price ? (
    <span className="price">{test.price}</span>
  ) : (
    <a className="price" href={tel(phone)}>
      la telefon
    </a>
  )

/** The list of tests by letter, filtered by text. The address keeps the search, so it can be shared. */
export const TestSearch: React.FC<{ groups: TestGroup[]; example: string; phone: string }> = ({ groups, example, phone }) => {
  const [q, setQ] = useState('')

  useEffect(() => setQ(new URLSearchParams(window.location.search).get('q') ?? ''), [])

  const update = (next: string) => {
    setQ(next)
    const p = new URLSearchParams(next.trim() ? { q: next.trim() } : undefined)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const words = fold(q).split(/\s+/).filter(Boolean)
  const found = groups
    .map((g) => ({
      ...g,
      tests: g.tests.filter((t) => {
        const text = fold(`${t.name} ${t.also ?? ''}`)
        return words.every((w) => alternatives(w).some((a) => text.includes(a)))
      }),
    }))
    .filter((g) => g.tests.length)
  const n = found.reduce((sum, g) => sum + g.tests.length, 0)

  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="t-q">Căutați o analiză</label>
        <div>
          <input id="t-q" onChange={(e) => update(e.target.value)} placeholder={`de exemplu ${example}`} type="search" value={q} />
        </div>
      </form>
      {!words.length && (
        <nav aria-label="Analize după literă">
          <ul className="letters">
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p aria-live="polite" className="result-count">
        {words.length > 0 && <strong>{n ? count(n, 'analiză găsită', 'analize găsite') : 'Nicio analiză găsită.'}</strong>}
      </p>
      {!n && (
        <p>
          Încercați alt cuvânt sau întrebați la telefon, <a href={tel(phone)}>{phone}</a>.{' '}
          <button className="as-link" onClick={() => update('')} type="button">
            Arătați toată lista
          </button>
        </p>
      )}
      {found.map((g) => (
        <section className="test-group" id={g.id} key={g.id}>
          <h2>{g.name}</h2>
          <ul className="rows">
            {g.tests.map((t) => (
              <li key={t.name}>
                <span>
                  {t.name}
                  {t.note && <small>{t.note}</small>}
                </span>
                <Price phone={phone} test={t} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
