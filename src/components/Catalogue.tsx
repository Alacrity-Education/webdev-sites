'use client'
import Link from 'next/link'
import React, { useState } from 'react'

type Item = { name: string; label: string; lead: string; href: string }
type Group = { title: string; href: string; products: Item[] }

/** Lower case, without diacritics, so "rugina" finds "rugină". */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

/** Every product, under its category, with a search box that narrows the list. */
export const Catalogue: React.FC<{ groups: Group[] }> = ({ groups }) => {
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean)
  const hits = groups
    .map((g) => ({
      ...g,
      products: g.products.filter((p) => {
        const text = plain(`${p.name} ${p.label} ${p.lead} ${g.title}`)
        return words.every((w) => text.includes(w))
      }),
    }))
    .filter((g) => g.products.length)
  const n = hits.reduce((s, g) => s + g.products.length, 0)
  return (
    <div className="wrap catalogue">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Căutați un produs</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: silicon" type="search" value={query} />
        <p aria-live="polite">
          {words.length === 0
            ? ''
            : n === 0
              ? 'Niciun produs găsit. Încercați alt cuvânt sau sunați.'
              : n === 1
                ? 'Un produs găsit'
                : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse găsite`}
        </p>
      </form>
      {hits.map((g) => (
        <section className="cat-group" key={g.href}>
          <h2>
            <Link href={g.href}>{g.title}</Link>
          </h2>
          <ul>
            {g.products.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.name}</Link>
                {p.label && <span>{p.label}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
