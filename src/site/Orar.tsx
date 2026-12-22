'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { Interval } from './date'

export type Rand = { slug: string; nume: string; profesor: string; loc: string; orar: Interval[][]; ore: string[] }

const ZILE = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri']
const SCURT = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi']
const CHEI = ['luni', 'marti', 'miercuri', 'joi', 'vineri']
/** The track shows 10:00 to 22:00, the hours in which teachers work. */
const START = 10
const ORE = 12
const ora = (t: string) => Number(t.slice(0, 2)) + Number(t.slice(3)) / 60
const pozitie = (t: string) => `${((ora(t) - START) / ORE) * 100}%`

const Alegere: React.FC<{
  titlu: string
  optiuni: { id: string; nume: string }[]
  ales: string
  alege: (id: string) => void
}> = (p) => (
  <fieldset className="alegere">
    <legend>{p.titlu}</legend>
    <div>
      {p.optiuni.map((o) => (
        <button key={o.id} type="button" aria-pressed={p.ales === o.id} onClick={() => p.alege(o.id)}>
          {o.nume}
        </button>
      ))}
    </div>
  </fieldset>
)

/**
 * Timetable of one place: the whole week as a table, or one day with a bar for
 * each group. The choice is kept in the address (?loc=alesd&zi=marti).
 */
export const Orar: React.FC<{ randuri: Rand[]; locuri: { id: string; nume: string }[] }> = ({ randuri, locuri }) => {
  const [loc, setLoc] = useState('oradea')
  const [zi, setZi] = useState('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const l = q.get('loc') ?? ''
    const z = q.get('zi') ?? ''
    if (locuri.some((x) => x.id === l)) setLoc(l)
    if (CHEI.includes(z)) setZi(z)
  }, [locuri])

  const alege = (l: string, z: string) => {
    setLoc(l)
    setZi(z)
    const q = new URLSearchParams()
    if (l !== 'oradea') q.set('loc', l)
    if (z) q.set('zi', z)
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)
  }

  const aici = randuri.filter((r) => r.loc === loc)
  const n = CHEI.indexOf(zi)
  const azi =
    n < 0
      ? []
      : aici
          .filter((r) => r.orar[n]!.length)
          .sort((a, b) => ora(a.orar[n]![0]![0]) - ora(b.orar[n]![0]![0]) || a.nume.localeCompare(b.nume, 'ro'))
  const nume = locuri.find((l) => l.id === loc)!.nume

  return (
    <div className="orar">
      <div className="alegeri">
        <Alegere titlu="Unde" optiuni={locuri} ales={loc} alege={(id) => alege(id, zi)} />
        <Alegere
          titlu="Când"
          optiuni={[{ id: '', nume: 'Toată săptămâna' }, ...ZILE.map((z, i) => ({ id: CHEI[i]!, nume: z }))]}
          ales={zi}
          alege={(id) => alege(loc, id)}
        />
      </div>
      <h2 aria-live="polite">{n < 0 ? `${nume}, toată săptămâna` : `${nume}, ${ZILE[n]!.toLowerCase()}`}</h2>
      {n < 0 ? (
        <table className="saptamana">
          <thead>
            <tr>
              <th scope="col">Cerc</th>
              {ZILE.map((z) => (
                <th key={z} scope="col">
                  {z}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {aici.map((r) => (
              <tr key={r.slug + r.profesor}>
                <th scope="row">
                  <Link href={`/cercuri/${r.slug}`}>{r.nume}</Link>
                  <span>{r.profesor}</span>
                </th>
                {r.ore.map((o, i) => (
                  <td key={ZILE[i]} data-zi={SCURT[i]} data-gol={!o || undefined}>
                    {o ? o.split(', ').map((x) => <span key={x}>{x}</span>) : <span aria-label="nu sunt ore">–</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="ziua">
          <div className="scara" aria-hidden="true">
            {[10, 12, 14, 16, 18, 20, 22].map((h) => (
              <span key={h} style={{ left: `${((h - START) / ORE) * 100}%` }}>
                {h}
              </span>
            ))}
          </div>
          <ul>
            {azi.map((r) => (
              <li key={r.slug + r.profesor}>
                <p className="ziua-nume">
                  <Link href={`/cercuri/${r.slug}`}>{r.nume}</Link>
                  <span>{r.profesor}</span>
                </p>
                <p className="ziua-ore">{r.ore[n]}</p>
                <div className="banda" aria-hidden="true">
                  {r.orar[n]!.map(([a, b]) => (
                    <i key={a} style={{ left: pozitie(a), width: `calc(${((ora(b) - ora(a)) / ORE) * 100}% - 3px)` }} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
