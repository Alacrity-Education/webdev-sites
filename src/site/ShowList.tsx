'use client'
import React, { useEffect, useState } from 'react'
import { ShowCard, type CardShow } from './ShowCard'

/** The chosen group is in the address (#varsta-5), so the menu and shared links open it. */
const GROUPS = [
  { id: 'toate', label: 'Toate', lo: 0, hi: 99 },
  { id: 'varsta-3', label: '3–4 ani', lo: 3, hi: 4 },
  { id: 'varsta-5', label: '5–7 ani', lo: 5, hi: 7 },
  { id: 'varsta-8', label: '8–12 ani', lo: 8, hi: 12 },
  { id: 'varsta-13', label: 'Adolescenți', lo: 13, hi: 99 },
]

export function ShowList({ shows }: { shows: CardShow[] }) {
  const [id, setId] = useState('toate')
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
  const list =
    id === 'toate'
      ? shows
      : shows
          .filter((s) => s.min <= g.hi && (s.max ?? 99) >= g.lo)
          // Closest to the chosen age first.
          .sort((a, b) => b.min - a.min)
  return (
    <>
      <nav className="chips" aria-label="Alege vârsta">
        <span>Ce vârstă are copilul?</span>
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
      <p className="count" aria-live="polite">
        {list.length}
        {list.length > 19 && ' de'} spectacole
        {id !== 'toate' && ', începând cu cele mai apropiate de această vârstă'}
      </p>
      <div className="cards">
        {list.map((s) => (
          <ShowCard key={s.slug} show={s} />
        ))}
      </div>
    </>
  )
}
