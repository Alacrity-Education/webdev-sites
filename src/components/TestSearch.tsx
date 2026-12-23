'use client'
import React, { useEffect, useState } from 'react'
import type { TestGroup } from '@/types'
import { alternatives, count, fold } from '@/utilities/text'
import { tel } from '@/utilities/phone'

/** The list of tests, filtered by text and group. The address keeps the search, so it can be shared. */
export const TestSearch: React.FC<{ groups: TestGroup[]; example?: string; phone: string }> = ({ groups, example, phone }) => {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setQ(p.get('q') ?? '')
    const g = p.get('grup') ?? ''
    setGroup(groups.some((x) => x.id === g) ? g : '')
    // A menu link to #biochimie must find its group, whatever was filtered before.
    const jump = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!groups.some((x) => x.id === id)) return
      setQ('')
      setGroup('')
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    }
    window.addEventListener('hashchange', jump)
    return () => window.removeEventListener('hashchange', jump)
  }, [groups])

  const update = (nq: string, ng: string) => {
    setQ(nq)
    setGroup(ng)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (ng) p.set('grup', ng)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const words = fold(q).split(/\s+/).filter(Boolean)
  const found = groups
    .filter((g) => !group || g.id === group)
    .map((g) => ({
      ...g,
      tests: g.tests.filter((t) => {
        const text = fold(`${t.name} ${t.also ?? ''} ${g.name}`)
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
          <input id="t-q" onChange={(e) => update(e.target.value, group)} placeholder={example && `de exemplu ${example}`} type="search" value={q} />
        </div>
        <fieldset>
          <legend className="sr">Grupa</legend>
          {[{ id: '', name: 'Toate' }, ...groups].map((g) => (
            <label className="chip" key={g.id}>
              <input checked={group === g.id} name="grup" onChange={() => update(q, g.id)} type="radio" value={g.id} />
              {g.name}
            </label>
          ))}
        </fieldset>
      </form>
      <p aria-live="polite" className="result-count">
        <strong>{n ? count(n, 'analiză', 'analize') : 'Nicio analiză găsită.'}</strong>
      </p>
      {!n && (
        <p>
          Încercați alt cuvânt sau întrebați la telefon, <a href={tel(phone)}>{phone}</a>.{' '}
          <button className="as-link" onClick={() => update('', '')} type="button">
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
                {t.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
