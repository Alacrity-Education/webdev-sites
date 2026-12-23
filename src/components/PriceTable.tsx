'use client'
import React, { useState } from 'react'
import type { PriceGroup } from '@/types'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** The imaging price list, with a search that ignores diacritics and a filter by kind. */
export const PriceTable: React.FC<{ groups: PriceGroup[] }> = ({ groups }) => {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<string | null>(null)
  const words = plain(query).split(/\s+/).filter(Boolean)
  const shown = groups
    .filter((g) => !kind || g.name === kind)
    .map((g) => ({ ...g, rows: g.rows.filter((r) => words.every((w) => plain(r.name).includes(w))) }))
    .filter((g) => g.rows.length)
  const count = shown.reduce((n, g) => n + g.rows.length, 0)
  return (
    <>
      <div className="filters">
        <label htmlFor="cauta">Căutați investigația</label>
        <input id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: genunchi" type="search" value={query} />
        <div aria-label="Tipul investigației" className="kinds" role="group">
          <button aria-pressed={!kind} onClick={() => setKind(null)} type="button">
            Toate
          </button>
          {groups.map((g) => (
            <button aria-pressed={kind === g.name} key={g.name} onClick={() => setKind(g.name)} type="button">
              {g.name}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {count === 0 ? 'Nicio investigație nu se potrivește. Ștergeți un cuvânt sau alegeți „Toate”.' : count === 1 ? 'O investigație' : `${count}${count % 100 >= 20 || count % 100 === 0 ? ' de' : ''} investigații`}
        </p>
      </div>
      {count > 0 && (
        <table className="prices">
          <caption className="sr">Tarife RMN și CT la clinica Sanamed, august 2022</caption>
          <thead>
            <tr>
              <th scope="col">Investigația</th>
              <th scope="col">Preț fără transport</th>
              <th scope="col">Preț cu transport MAS</th>
            </tr>
          </thead>
          {shown.map((g) => (
            <tbody key={g.name}>
              <tr className="kind">
                <th colSpan={3} scope="rowgroup">
                  {g.name}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td data-label="Fără transport">{r.without}</td>
                  <td data-label="Cu transport MAS">
                    {r.with}
                    {r.check && <span className="check">de confirmat</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      )}
    </>
  )
}
