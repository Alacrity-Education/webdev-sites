'use client'
import React, { useState } from 'react'

import { NIVEL, ZILE, minute, profesor, type Rand } from './date'
import { weekday } from './dates'
import { FaraOrar } from './Orare'
import { tipo } from './Text'
import { useNow } from './useNow'

/** All groups of one day, in order of time. Opens on today, or on the first day with groups. */
export function OrarZi({ randuri, locuri }: { randuri: Rand[]; locuri: { slug: string; nume: string }[] }) {
  const now = useNow()
  const azi = now ? weekday(now.ymd) : -1
  const [loc, setLoc] = useState('craiova')
  const [ales, setAles] = useState<number | null>(null)
  const zile = ZILE.map((_, i) => i).filter((i) => randuri.some((r) => r.loc === loc && r.zi === i))
  const dorit = ales ?? azi
  const zi = zile.includes(dorit) ? dorit : (zile[0] ?? 0)
  const locNume = locuri.find((l) => l.slug === loc)!.nume
  const lista = randuri
    .filter((r) => r.loc === loc && r.zi === zi)
    .sort((a, b) => minute(a.start) - minute(b.start) || a.nume.localeCompare(b.nume, 'ro'))

  return (
    <>
      <div className="orar-alege">
        <label>Unde
          <select value={loc} onChange={(e) => setLoc(e.target.value)}>
            {locuri.map((l) => <option key={l.slug} value={l.slug}>{l.nume}</option>)}
          </select>
        </label>
        {zile.length > 0 && <div role="group" aria-label="Ziua" className="zile-butoane">
          {zile.map((i) => (
            <button key={i} type="button" aria-pressed={i === zi} onClick={() => setAles(i)}>{ZILE[i]}</button>
          ))}
        </div>}
      </div>
      <h2 className="orar-titlu" role="status">{zile.length ? `${ZILE[zi]}, ${locNume}` : locNume}</h2>
      {!zile.length && <FaraOrar slug={loc} nume={locNume} />}
      {zile.length > 0 && <ul className="orar-lista">
        {lista.map((r) => (
          <li key={r.cerc + r.prof + r.g + r.start}>
            <strong>{tipo(`${r.start}–${r.end}`)}</strong>
            <span><a href={r.url}>{tipo(r.nume)}{r.fel ? ` (${r.fel.toLowerCase()})` : ''}</a><small>{profesor(r.prof)}</small></span>
            <span>{tipo(r.varsta) || 'vârsta nu este trecută'}<small>{NIVEL[r.nivel]}</small></span>
            <span>{tipo(r.unde)}</span>
          </li>
        ))}
      </ul>}
    </>
  )
}
