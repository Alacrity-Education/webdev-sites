'use client'
import React, { useState } from 'react'

export type TestGroup = { id: string; title: string; items: string[] }

const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** The list of tests by group, filtered while typing. */
export const TestSearch: React.FC<{ groups: TestGroup[]; example: string }> = ({ groups, example }) => {
  const [q, setQ] = useState('')
  const words = fold(q).split(/\s+/).filter(Boolean)
  const found = groups
    .map((g) => ({ ...g, items: g.items.filter((t) => words.every((w) => fold(`${t} ${g.title}`).includes(w))) }))
    .filter((g) => g.items.length)
  const n = found.reduce((sum, g) => sum + g.items.length, 0)
  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta-analiza">Căutați o analiză</label>
        <input id="cauta-analiza" onChange={(e) => setQ(e.target.value)} placeholder={`de exemplu ${example}`} type="search" value={q} />
        <p aria-live="polite">{words.length > 0 && (n ? `Rezultate: ${n}` : 'Nu apare în listă. Întrebați la telefon.')}</p>
      </form>
      {found.map((g) => (
        <section className="tests" id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
