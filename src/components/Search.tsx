'use client'
import Link from 'next/link'
import React, { useState } from 'react'

export type Entry = { label: string; kind: string; href: string; words?: string }
const plain = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** Finds a model, product or section by name. The last letter of a long word is ignored, so "menghina" finds "Menghine". */
export function Search({ entries }: { entries: Entry[] }) {
  const [q, setQ] = useState('')
  const words = plain(q).split(/\s+/).filter(Boolean).map((w) => (w.length > 5 ? w.slice(0, -1) : w))
  const found = words.length ? entries.filter((e) => words.every((w) => plain(`${e.label} ${e.kind} ${e.words ?? ''}`).includes(w))) : []
  return (
    <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
      <label htmlFor="q">Căutați un model sau un produs</label>
      <input autoComplete="off" id="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: T57 sau carotier" type="search" value={q} />
      <div aria-live="polite">
        {words.length > 0 &&
          (found.length ? (
            <ul>
              {found.slice(0, 12).map((e) => (
                <li key={e.href + e.label}>
                  <Link href={e.href}>{e.label}</Link> <span className="muted">{e.kind}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Nu am găsit „{q.trim()}”. Sunați la <a href="tel:+40350427825">0350 427 825</a>.
            </p>
          ))}
      </div>
    </form>
  )
}
