'use client'
import React, { useState } from 'react'
import parts from '@/site/parts.json'

const lists = [
  { id: 'fh12', title: 'Piese Volvo FH 12', rows: parts.fh12 },
  { id: 'fl618', title: 'Piese Volvo FL 618', rows: parts.fl618 },
]
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
// The lists shorten left and right; people type the whole word.
const words = (q: string) =>
  plain(q).split(/\s+/).filter(Boolean).map((w) => (/^stang/.test(w) ? 'stg' : /^dreapt|^drept/.test(w) ? 'drt' : w))

export const PartsList = () => {
  const [query, setQuery] = useState('')
  const wanted = words(query)
  const found = lists.map((l) => ({
    ...l,
    hits: l.rows.filter((r) => wanted.every((w) => plain(r.join(' ')).includes(w))),
  }))
  const total = found.reduce((n, l) => n + l.hits.length, 0)
  return (
    <>
      <div className="search">
        <label htmlFor="q">Căutați după denumire sau cod</label>
        <input autoComplete="off" id="q" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: radiator" type="search" value={query} />
        <p role="status">
          {wanted.length ? (total === 1 ? 'O poziție găsită' : total ? `Poziții găsite: ${total}` : 'Nicio poziție găsită. Întrebați la telefon.') : ''}
        </p>
      </div>
      <ul aria-label="Mergeți la listă" className="jump lists-jump">
        {found.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`}>
              {l.title} ({l.hits.length})
            </a>
          </li>
        ))}
      </ul>
      <div className="lists">
        {found.map((l) => (
          <section aria-labelledby={l.id} key={l.id}>
            <h2 id={l.id}>{l.title}</h2>
            {l.hits.length ? (
              <table>
                <thead>
                  <tr>
                    <th scope="col">Denumire</th>
                    <th scope="col">Cod</th>
                  </tr>
                </thead>
                <tbody>
                  {l.hits.map(([name, code], i) => (
                    <tr key={i}>
                      <td>{name}</td>
                      <td className="code">{code || <span className="none">fără cod în listă</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>Nicio poziție în această listă.</p>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
