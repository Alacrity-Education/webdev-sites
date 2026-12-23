'use client'
import React, { useState } from 'react'
import type { PriceGroup, PriceRow } from '@/types'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Singular and plural find the same rows: "coroane" finds "coroană", "implanturi" finds "implant". */
const stem = (w: string) => (w.length > 4 ? w.replace(/(uri|ii|[aeiu])$/, '') : w)

export const PriceTable: React.FC<{ name: string; rows: PriceRow[] }> = ({ name, rows }) => (
  <table className="prices">
    <caption className="sr">{name}</caption>
    <thead className="sr">
      <tr>
        <th scope="col">Tratament</th>
        <th scope="col">Preț</th>
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.label}>
          <th scope="row">{r.label}</th>
          <td>{r.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

export const PriceFinder: React.FC<{ groups: PriceGroup[] }> = ({ groups }) => {
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean).map(stem)
  // The name of the group counts too: "ortodontie consultatie" finds one row.
  const found = (group: string, rows: PriceRow[]) =>
    rows.filter((r) => words.every((w) => plain(`${group} ${r.label}`).includes(w)))
  const shown = groups
    .map((g) => ({ ...g, rows: found(g.name, g.rows), more: g.more && { ...g.more, rows: found(`${g.name} ${g.more.name}`, g.more.rows) } }))
    .filter((g) => g.rows.length || g.more?.rows.length)
  const count = shown.reduce((n, g) => n + g.rows.length + (g.more?.rows.length ?? 0), 0)

  return (
    <div className="wrap price-page">
      <div className="finder">
        <label htmlFor="cauta">Căutați un tratament</label>
        <input id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: detartraj" type="search" value={query} />
        <p aria-live="polite">{words.length ? (count ? `${count} ${count === 1 ? 'rezultat' : 'rezultate'}` : 'Niciun rezultat. Încercați alt cuvânt sau sunați la cabinet.') : ''}</p>
        {!words.length && (
          <nav aria-label="Categorii de prețuri">
            <ul>
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      <div className="price-groups">
        {shown.map((g) => (
          <section id={g.id} key={g.id}>
            <h2>{g.name}</h2>
            {g.rows.length > 0 && <PriceTable name={g.name} rows={g.rows} />}
            {g.more && g.more.rows.length > 0 && (
              <>
                <h3>{g.more.name}</h3>
                <PriceTable name={`${g.name}, ${g.more.name}`} rows={g.more.rows} />
              </>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
