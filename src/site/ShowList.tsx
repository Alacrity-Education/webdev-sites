'use client'
import React, { useEffect, useState } from 'react'
import { ShowCard, type CardShow } from './ShowCard'
import { GROUPS } from './groups'
import { count } from './text'

/** The chosen group is in the address (#varsta-5), so links from other pages open it. */
const SHORT = 45

export function ShowList({ shows }: { shows: CardShow[] }) {
  const [id, setId] = useState('toate')
  const [short, setShort] = useState(false)
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1)
      setId(GROUPS.some((g) => g.id === h) ? h : 'toate')
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const g = GROUPS.find((x) => x.id === id)!
  const list = shows
    .filter((s) => id === 'toate' || (s.min <= g.hi && (s.max ?? 99) >= g.lo))
    .filter((s) => !short || (s.minutes ?? 99) <= SHORT)
  // Closest to the chosen age first; otherwise the theatre's own order.
  if (id !== 'toate') list.sort((a, b) => b.min - a.min)
  return (
    <>
      <div className="filters">
        <nav className="chips" aria-label="Alege vârsta">
          <span>Ce vârstă are spectatorul?</span>
          <ul>
            {GROUPS.map((x) => (
              <li key={x.id}>
                <a id={x.id} href={`#${x.id}`} aria-current={x.id === id ? 'true' : undefined}>
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <label className="check">
          <input type="checkbox" checked={short} onChange={(e) => setShort(e.target.checked)} />
          Cel mult {SHORT} de minute
        </label>
      </div>
      <p className="count" aria-live="polite">
        {count(list.length, 'spectacol', 'spectacole')}
        {id !== 'toate' && list.length > 1 && ', începând cu cele mai apropiate de această vârstă'}
      </p>
      <div className="cards">
        {list.map((s) => (
          <ShowCard key={s.slug} show={s} />
        ))}
      </div>
    </>
  )
}
