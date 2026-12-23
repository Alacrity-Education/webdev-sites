'use client'
import React, { useState } from 'react'
import { Mark } from './LabelTile'

export type Row = {
  id: string
  name: string
  colour: string
  also?: string
  items: { name: string; href: string; sizes: string[] }[]
}

/** Lower case, without diacritics, so "canepa" finds "Cânepă". */
const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')

export const FinderList: React.FC<{ rows: Row[] }> = ({ rows }) => {
  const [q, setQ] = useState('')
  const words = plain(q).split(/\s+/).filter(Boolean)
  const shown = rows
    .map((r) => {
      const head = plain(`${r.name} ${r.also ?? ''}`)
      return { ...r, items: r.items.filter((i) => words.every((w) => `${head} ${plain(i.name)}`.split(/[\s(]+/).some((x) => x.startsWith(w)))) }
    })
    .filter((r) => r.items.length)
  const count = shown.reduce((n, r) => n + r.items.length, 0)
  return (
    <>
      <div className="search">
        <label htmlFor="cauta">Căutați o plantă sau un produs</label>
        <input
          autoComplete="off"
          id="cauta"
          onChange={(e) => setQ(e.target.value)}
          placeholder="de exemplu: cânepă"
          type="search"
          value={q}
        />
        <p aria-live="polite">{words.length ? (count === 1 ? 'Un produs găsit' : count ? `${count} produse găsite` : 'Niciun produs găsit') : ''}</p>
      </div>
      {count === 0 && (
        <p>
          Nu avem acest produs în listă. Sunați la <a href="tel:+40751338473">0751 338 473</a>.
        </p>
      )}
      <ul className="finder">
        {shown.map((r) => (
          <li id={r.id} key={r.id}>
            <h2>
              <Mark colour={r.colour} />
              {r.name}
            </h2>
            <ul>
              {r.items.map((i) => (
                <li key={i.href}>
                  <a href={i.href}>{i.name}</a>
                  <span>
                    {i.sizes.map((s, n) => (
                      <React.Fragment key={s}>
                        {n > 0 && ', '}
                        {s}
                      </React.Fragment>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  )
}
