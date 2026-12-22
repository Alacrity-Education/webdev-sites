'use client'
import React, { useState } from 'react'
import type { DocGroup, LinkItem } from './types'
import { A, keep } from './ui'

const plain = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

const List: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="link-list">
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <span className="note">{keep(l.note)}</span>}
      </li>
    ))}
  </ul>
)

const Year: React.FC<{ y: DocGroup['years'][number] }> = ({ y }) => (
  <>
    {y.year && <h3 className="year">{y.year}</h3>}
    <List items={y.items} />
  </>
)

export const Documents: React.FC<{ groups: DocGroup[] }> = ({ groups }) => {
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean)
  const found = groups.flatMap((g) =>
    g.years.flatMap((y) =>
      y.items
        .filter((l) => {
          const text = plain(`${g.title} ${y.year ?? ''} ${l.label}`)
          return words.every((w) => text.includes(w))
        })
        .map((l) => ({ ...l, note: [g.title, y.year].filter(Boolean).join(', ') })),
    ),
  )
  return (
    <>
      <label className="search">
        <span>Caută în documente</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="de exemplu: buget 2025"
        />
      </label>
      <div aria-live="polite">
        {words.length > 0 && (
          <p className="note">
            {found.length === 0
              ? 'Niciun document găsit.'
              : found.length === 1
                ? 'Un document găsit.'
                : `${found.length}${found.length % 100 > 19 || found.length % 100 === 0 ? ' de' : ''} documente găsite.`}
          </p>
        )}
      </div>
      {words.length > 0 ? (
        <List items={found} />
      ) : (
        <>
          <nav aria-label="Categorii de documente">
            <ul className="jump">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          {groups.map((g) => {
            const [first, ...older] = g.years
            return (
              <section key={g.id} id={g.id} className="docs">
                <h2>{keep(g.title)}</h2>
                {first && <Year y={first} />}
                {older.length > 0 && (
                  <details>
                    <summary>
                      {older.length === 1
                        ? `Documente din ${older[0]!.year}`
                        : `Documente din anii ${older.at(-1)!.year}–${older[0]!.year}`}
                      <span className="sr-only">: {g.title}</span>
                    </summary>
                    {older.map((y) => (
                      <Year key={y.year} y={y} />
                    ))}
                  </details>
                )}
              </section>
            )
          })}
        </>
      )}
    </>
  )
}
