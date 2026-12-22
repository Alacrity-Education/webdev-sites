'use client'

import React, { useState } from 'react'

import { hotarari, simplu, type Hotarare } from './date'
import { formatDate } from './dates'
import { A, tipo } from './Text'

const TEME: [Hotarare['tema'] | '', string][] = [
  ['', 'Toate'],
  ['tarife', 'Tarife'],
  ['buget', 'Buget și cotizații'],
  ['contracte', 'Contracte și studii'],
  ['organizare', 'Statut și conducere'],
]
const cheie = (h: Hotarare) =>
  simplu(`${h.titlu} nr ${h.nr} ${formatDate(h.data)} ${h.data.split('-').reverse().join('.')} hotararea ${h.nr}`)
const index = hotarari.map((h) => ({ h, cheie: cheie(h) }))
const ani = [...new Set(hotarari.map((h) => h.data.slice(0, 4)))]

/** Every decision by year, with a search and a topic filter. The full list is in the exported HTML. */
export const ListaHotarari: React.FC = () => {
  const [text, setText] = useState('')
  const [tema, setTema] = useState('')
  const cuvinte = simplu(text).split(' ').filter(Boolean)
  const aici = index.filter((x) => (!tema || x.h.tema === tema) && cuvinte.every((c) => x.cheie.includes(c))).map((x) => x.h)
  const n = aici.length
  return (
    <div className="container sectiune">
      <form className="filtru" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Caută în titluri
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="cotizație 2026, lotul 2, statut" />
        </label>
        <fieldset>
          <legend>Subiect</legend>
          {TEME.map(([id, nume]) => (
            <button key={id} type="button" aria-pressed={tema === id} onClick={() => setTema(id)}>{nume}</button>
          ))}
        </fieldset>
      </form>
      <p role="status" className="mic">
        {n === 1 ? 'O hotărâre' : `${n}${n % 100 >= 20 || (n && n % 100 === 0) ? ' de' : ''} hotărâri`}
      </p>
      {!n && <p>Nicio hotărâre nu se potrivește. Încearcă un singur cuvânt sau alege „Toate”.</p>}
      {ani.map((an) => {
        const grup = aici.filter((h) => h.data.startsWith(an))
        return (
          <section key={an} id={`an-${an}`} hidden={!grup.length} className="an">
            <h2>{an}</h2>
            <ul className="hotarari">
              {grup.map((h) => (
                <li key={h.url}>
                  <span className="nr">{tipo(`nr. ${h.nr}`)}</span>
                  <time dateTime={h.data}>{tipo(formatDate(h.data))}</time>
                  <A href={h.url}>{tipo(h.titlu)}</A>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
