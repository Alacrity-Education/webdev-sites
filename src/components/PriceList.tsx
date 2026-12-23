'use client'

import React, { useState } from 'react'
import { joined } from './Md'

export type Chapter = { id: string; title: string; rows: [work: string, unit: string, price: string][] }

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** One form for "ușă" and "uși", "tencuială" and "tencuieli". */
const stem = (w: string) => (w.length > 2 ? w.replace(/ia/g, 'ie').replace(/ea/g, 'e').replace(/(?<=..)[aeiou]+$/, '') : w)
const split = (s: string) => plain(s).split(/[^a-z0-9,]+/).filter(Boolean)

/** A word of the search fits a word of the list that starts with it or has the same stem: "usi" does not find "inclusiv". */
const fits = (typed: string, listed: string) => listed.startsWith(typed) || stem(listed) === stem(typed)

/** The price list by chapters, with a search that ignores diacritics and accepts the words in any order. */
export function PriceList({ chapters }: { chapters: Chapter[] }) {
  const [query, setQuery] = useState('')
  const words = split(query)
  const found = (title: string, work: string) => {
    const listed = split(`${title} ${work}`)
    return words.every((w) => listed.some((l) => fits(w, l)))
  }
  const shown = chapters.map((c) => ({ ...c, rows: c.rows.filter((r) => found(c.title, r[0])) })).filter((c) => c.rows.length)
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
                  <td>{joined(work.replace(/ (?=(?:mm|cm|m|mp|ml|mc)\b)/g, '\u00a0'))}</td>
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
