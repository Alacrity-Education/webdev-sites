'use client'

import React, { useEffect, useMemo, useState } from 'react'

export type Row = { name: string; text?: string; category: string; href: string }

const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
/** "g154", "G 154" and "g-154" are the same code. */
const tight = (s: string) => plain(s).replace(/[^a-z0-9]+/g, '')

/** Every model in one list, narrowed while typing. /modele?q=... opens it already narrowed. */
export function Finder({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState('')
  useEffect(() => setQ(new URLSearchParams(window.location.search).get('q') ?? ''), [])

  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean)
    if (!words.length) return rows
    const code = tight(q)
    return rows.filter((r) => {
      const all = plain(`${r.category} ${r.name} ${r.text ?? ''}`)
      return (code.length > 2 && tight(r.name).includes(code)) || words.every((w) => all.includes(w))
    })
  }, [q, rows])

  const groups = new Map<string, Row[]>()
  for (const r of found) groups.set(r.category, [...(groups.get(r.category) ?? []), r])

  return (
    <div className="finder">
      <form onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Cod, nume sau culoare</label>
        <input autoComplete="off" id="cauta" name="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu G 154, onyx verde, stejar" type="search" value={q} />
      </form>
      <p aria-live="polite" className="muted">
        {found.length === 0 ? 'Niciun model găsit. Încercați alt cod sau sunați departamentul de vânzări.' : found.length === 1 ? 'Un model' : `${found.length}${found.length % 100 >= 20 || (found.length > 100 && found.length % 100 === 0) ? ' de' : ''} modele`}
      </p>
      {[...groups].map(([category, list]) => (
        <section key={category}>
          <h2>{category}</h2>
          <ul>
            {list.map((r) => (
              <li key={r.href}>
                {/* A plain link: only a full page load marks the model with :target. */}
                <a href={r.href}>{r.name}</a>
                {r.text && <span> {r.text}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
