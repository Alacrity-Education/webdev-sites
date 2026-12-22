'use client'
import { useState } from 'react'

import type { Card } from '@/site/show'

import { ShowCard } from './ShowCard'

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const AGES = [3, 4, 5, 6, 10, 12, 14, 16]

/** Search by title and by the age of the spectator. */
export function Repertoire({ cards }: { cards: Card[] }) {
  const [text, setText] = useState('')
  const [age, setAge] = useState(0)
  const seen = cards.filter((c) => plain(c.title).includes(plain(text.trim())) && (!age || (c.from !== null && c.from <= age)))
  return (
    <>
      <form className="filter" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>Căutați un spectacol
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="de exemplu, Capra" />
        </label>
        <label>Vârsta spectatorului
          <select value={age} onChange={(e) => setAge(Number(e.target.value))}>
            <option value={0}>orice vârstă</option>
            {AGES.map((a) => <option key={a} value={a}>{a} ani{a === 16 ? ' sau mai mult' : ''}</option>)}
          </select>
        </label>
        <p className="count" aria-live="polite">{seen.length === 1 ? 'un spectacol' : `${seen.length}${seen.length >= 20 ? ' de' : ''} spectacole`}</p>
      </form>
      {seen.length
        ? <div className="cards">{seen.map((c) => <ShowCard key={c.slug} card={c} level={2} />)}</div>
        : <p className="note">Niciun spectacol nu se potrivește. Încercați alt titlu sau altă vârstă.</p>}
    </>
  )
}
