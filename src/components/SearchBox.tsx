'use client'

import React, { useEffect, useMemo, useState } from 'react'

export type Found = { name: string; where: string; href: string; more: string }

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u2060]/g, '')
    .replace(/(\d),(?=\d)/g, '$1.')
const MAX = 40

/** Filters the products while typing. Accents, capitals and the order of the words do not matter. ?q= fills the field. */
export function SearchBox({ list }: { list: Found[] }) {
  const [q, setQ] = useState('')
  useEffect(() => setQ(new URLSearchParams(window.location.search).get('q') ?? ''), [])
  const index = useMemo(() => list.map((f) => plain(`${f.name} ${f.where} ${f.more}`)), [list])
  const words = plain(q).split(/\s+/).filter(Boolean)
  const all = words.length ? list.filter((_, i) => words.every((w) => index[i]!.includes(w))) : []
  // Names that begin with the first word come first: "argilă" leads to expanded clay before clay tiles.
  const first = (f: Found) => (plain(f.name).startsWith(words[0]!) ? 0 : 1)
  const found = [...all].sort((a, b) => first(a) - first(b))

  return (
    <form action="/produse" className="search" onSubmit={(e) => e.preventDefault()} role="search">
      <label htmlFor="cauta-produs">Căutați un produs</label>
      <div>
        <input autoComplete="off" id="cauta-produs" name="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: țiglă" type="search" value={q} />
      </div>
      <p aria-live="polite" className="search-count">
        {words.length > 0 &&
          (found.length === 0
            ? 'Nu am găsit produsul în listă. Sunați-ne: 0233 223 401.'
            : found.length === 1
              ? 'Un rezultat'
              : `${found.length} ${found.length % 100 > 19 || found.length % 100 === 0 ? 'de ' : ''}rezultate${found.length > MAX ? `, primele ${MAX} sunt mai jos` : ''}`)}
      </p>
      {found.length > 0 && (
        <ul className="results">
          {found.slice(0, MAX).map((f, i) => (
            <li key={i}>
              <a href={f.href}>{f.name}</a> <span>{f.where}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
