'use client'
import React, { useEffect, useState } from 'react'

import { nb } from './text'

export type Phone = { label: string; href?: string }
export type Lawyer = {
  name: string
  address: string
  town: string
  phones: Phone[]
  decision?: string
  courts?: string
  /** Suspension or interdiction, exactly as the bar publishes it. */
  status?: string
  note?: string
  workplace?: string
  kind?: string
}

const TOWNS = ['Călărași', 'Oltenița', 'Alte localități']
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const Entry: React.FC<{ p: Lawyer }> = ({ p }) => (
  <li className="lawyer">
    <div>
      <h3>{nb(p.name)}</h3>
      {p.kind && <p className="small">{p.kind}</p>}
      {p.status && <p className="lawyer__status">{nb(p.status)}</p>}
      {p.note && <p className="small">{nb(p.note)}</p>}
    </div>
    <div>
      <p>{nb(p.address)}</p>
      {p.workplace && <p>Punct de lucru: {nb(p.workplace)}</p>}
      <p className="small">
        {[p.courts && `Instanțe: ${p.courts}`, p.decision && nb(p.decision)].filter(Boolean).join('. ')}
      </p>
    </div>
    <p className="lawyer__phones">
      {p.phones.map((t) =>
        t.href ? (
          <a key={t.label} href={t.href} aria-label={`Sună la ${t.label}, ${p.name}`}>
            {t.label}
          </a>
        ) : (
          <span key={t.label}>{t.label} (număr incomplet în tablou)</span>
        ),
      )}
    </p>
  </li>
)

/** The bar's list with a search by name, street or town. Without JavaScript the whole list is shown. */
export const Register: React.FC<{ people: Lawyer[]; firms: Lawyer[] }> = ({ people, firms }) => {
  const [text, setText] = useState('')
  const [town, setTown] = useState('')
  // The search box on the front page sends ?nume=
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('nume')
    if (asked) setText(asked)
  }, [])
  const words = plain(text).split(/[\s,-]+/).filter(Boolean)
  const match = (p: Lawyer) => {
    const all = plain(`${p.name} ${p.address} ${p.workplace ?? ''} ${p.note ?? ''}`)
    return (!town || p.town === town) && words.every((w) => all.includes(w))
  }
  const shown = people.filter(match)
  const shownFirms = firms.filter(match)
  return (
    <div>
      <div className="search" role="search">
        <label>
          <span>Nume, stradă sau localitate</span>
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
        </label>
        <label>
          <span>Localitatea sediului</span>
          <select value={town} onChange={(e) => setTown(e.target.value)}>
            <option value="">Toate</option>
            {TOWNS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="small search__count" role="status">
        {shown.length
          ? `Avocați afișați: ${shown.length} din ${people.length}`
          : 'Niciun avocat găsit. Încearcă numai numele de familie.'}
      </p>
      <ul>
        {shown.map((p) => (
          <Entry key={p.name} p={p} />
        ))}
      </ul>
      {shownFirms.length > 0 && (
        <>
          <h2 className="heading register__firms">Societăți profesionale</h2>
          <ul>
            {shownFirms.map((p) => (
              <Entry key={p.name} p={p} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
