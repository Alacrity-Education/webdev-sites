'use client'

import React, { useState } from 'react'

export type Chapter = { id: string; title: string; rows: [work: string, unit: string, price: string][] }

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Without the ending, so "fațadă" also finds "fațade". */
const stem = (w: string) => (w.length > 4 ? w.replace(/[aeiou]+$/, '') : w)

/** The price list by chapters, with a search that ignores diacritics and accepts the words in any order. */
export function PriceList({ chapters }: { chapters: Chapter[] }) {
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean).map(stem)
  const shown = chapters
    .map((c) => ({ ...c, rows: c.rows.filter((r) => words.every((w) => plain(`${c.title} ${r[0]}`).includes(w))) }))
    .filter((c) => c.rows.length)
  const count = shown.reduce((n, c) => n + c.rows.length, 0)

  return (
    <div className="prices">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Căutați o lucrare</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: parchet" type="search" value={query} />
        <p aria-live="polite">
          {words.length > 0 && (count ? `${count} ${count === 1 ? 'lucrare găsită' : 'lucrări găsite'}` : 'Nicio lucrare găsită. Încercați alt cuvânt sau sunați.')}
        </p>
      </form>
      {words.length === 0 && (
        <nav aria-label="Capitolele listei">
          <ul className="index">
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{c.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {shown.map((c) => (
        <section id={c.id} key={c.id}>
          <h2>{c.title}</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Lucrare</th>
                <th scope="col">Preț fără TVA</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map(([work, unit, price]) => (
                <tr key={work}>
                  <td>{work.replace(/ (?=(?:mm|cm|m|mp|ml|mc)\b)/g, ' ').replace('gips-carton', 'gips-⁠carton')}</td>
                  <td>
                    <strong>{price}</strong> lei/{unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  )
}
