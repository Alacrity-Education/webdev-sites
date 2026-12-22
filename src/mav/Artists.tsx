'use client'
import React, { useId, useState } from 'react'

const plain = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Every artist in the collection, with a filter that ignores accents. */
export const Artists: React.FC<{ letters: { letter: string; names: string[] }[] }> = ({ letters }) => {
  const id = useId()
  const [q, setQ] = useState('')
  const words = plain(q).split(/\s+/).filter(Boolean)
  const shown = letters
    .map((l) => ({ ...l, names: l.names.filter((n) => words.every((w) => plain(n).includes(w))) }))
    .filter((l) => l.names.length)
  const count = shown.reduce((n, l) => n + l.names.length, 0)
  return (
    <div className="artists">
      <div className="search">
        <label htmlFor={id}>Caută un artist</label>
        <input
          id={id}
          type="search"
          value={q}
          autoComplete="off"
          placeholder="de exemplu, Tonitza"
          onChange={(e) => setQ(e.target.value)}
        />
        <p role="status">
          {words.length > 0 &&
            (count === 0 ? 'Niciun nume găsit' : count === 1 ? '1 nume găsit' : `${count}${count % 100 === 0 || count % 100 > 19 ? ' de' : ''} nume găsite`)}
        </p>
      </div>
      {words.length === 0 && (
        <nav className="alphabet" aria-label="Litere">
          {letters.map((l) => (
            <a key={l.letter} href={`#litera-${l.letter.toLowerCase()}`}>
              {l.letter}
            </a>
          ))}
        </nav>
      )}
      {shown.map((l) => (
        <section key={l.letter} id={`litera-${l.letter.toLowerCase()}`}>
          <h2>{l.letter}</h2>
          <ul>
            {l.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
