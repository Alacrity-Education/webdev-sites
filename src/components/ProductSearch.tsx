'use client'

import React, { useState } from 'react'

type Item = { name: string; code: string; text: string; group: string; href: string; more: string }

/** Without diacritics, so "clema" finds "Clemă"; "40 x 40" and "42.4" are read like "40 × 40" and "42,4". */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1x')
    .replace(/(\d)\.(?=\d)/g, '$1,')
const SHOWN = 12

export function ProductSearch({ items }: { items: Item[] }) {
  const [text, setText] = useState('')
  const words = plain(text).split(/\s+/).filter(Boolean)
  const hits = words.length
    ? items
        .filter((i) => {
          const all = plain([i.name, i.code, i.text, i.group, i.more].join(' '))
          return words.every((w) => all.includes(w))
        })
        // A match in the name comes before one in the details.
        .sort((a, b) => Number(words.every((w) => plain(b.name).includes(w))) - Number(words.every((w) => plain(a.name).includes(w))))
    : []
  return (
    <div className="finder">
      <label htmlFor="cauta-produs">Căutați un produs după nume, număr MOD sau cod</label>
      <input autoComplete="off" id="cauta-produs" onChange={(e) => setText(e.target.value)} placeholder="de exemplu: 6904 sau clemă" type="search" value={text} />
      <p aria-live="polite" className="muted">
        {!words.length
          ? `${items.length} de produse în listă.`
          : !hits.length
            ? 'Niciun produs din listă nu se potrivește. Scrieți firmei: gama producătorului este mai largă decât lista de pe site.'
            : hits.length === 1
              ? 'Un produs găsit.'
              : `${hits.length}${hits.length > 19 ? ' de' : ''} produse găsite${hits.length > SHOWN ? `, primele ${SHOWN} mai jos` : ''}.`}
      </p>
      {hits.length > 0 && (
        <ul>
          {hits.slice(0, SHOWN).map((i) => (
            <li key={i.href}>
              {/* A plain link: the router would change the address without marking the product (:target). */}
              <a href={i.href}>
                <strong>{i.name}</strong>
                <span>
                  {i.group}. {i.text} Cod {i.code}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
