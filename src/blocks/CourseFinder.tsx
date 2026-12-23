'use client'
import React, { useState } from 'react'
import { joined } from '@/components/Md'
import type { Domain } from '@/types'

/** "Îngrijitoare" and "ingrijitoare" must both match. */
const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')

export const CourseFinder: React.FC<{ domains: Domain[] }> = ({ domains }) => {
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean)
  const shown = domains
    .map((d) => ({ ...d, courses: d.courses.filter((c) => words.every((w) => plain(`${c.name} ${d.title}`).includes(w))) }))
    .filter((d) => d.courses.length)
  const count = shown.reduce((n, d) => n + d.courses.length, 0)
  return (
    <>
      <div className="finder">
        <label htmlFor="meseria">Căutați o meserie</label>
        <input autoComplete="off" id="meseria" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: sudor" type="search" value={query} />
        <p aria-live="polite" className="note">
          {!words.length ? `${count} de cursuri` : count === 0 ? 'Niciun curs cu acest nume. Sunați și întrebați.' : count === 1 ? '1 curs găsit' : `${count}${count > 19 ? ' de' : ''} cursuri găsite`}
        </p>
      </div>
      {shown.map((d) => (
        <section className="domain" id={d.id} key={d.id}>
          <h2>{d.title}</h2>
          <ul>
            {d.courses.map((c) => (
              <li key={c.name}>
                {c.name}
                {c.note && <span className="note">{joined(c.note)}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
