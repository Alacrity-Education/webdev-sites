'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { LOCURI, NUME_ZI, sedinta, ZILE, type Zi } from './cercuri'
import type { Rezumat } from './Lista'
import { tipo } from './Text'

const CHEI: Record<Zi, string> = { L: 'luni', Ma: 'marti', Mi: 'miercuri', J: 'joi', V: 'vineri', S: 'sambata' }

/** The timetable by town: the whole week as a table, or the sessions of one day in order (?zi=marti). */
export const Orar: React.FC<{ cercuri: Rezumat[] }> = ({ cercuri }) => {
  const [zi, setZi] = useState<Zi | ''>('')
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('zi')
    const z = ZILE.find((x) => CHEI[x] === q)
    if (z) setZi(z)
  }, [])
  const alege = (z: Zi | '') => {
    setZi(z)
    window.history.replaceState(null, '', z ? `?zi=${CHEI[z]}` : window.location.pathname)
  }

  return (
    <div className="container orar">
      <fieldset className="alegere">
        <legend>Ziua</legend>
        <div>
          <button type="button" aria-pressed={!zi} onClick={() => alege('')}>
            Toată săptămâna
          </button>
          {ZILE.map((z) => (
            <button key={z} type="button" aria-pressed={zi === z} onClick={() => alege(z)}>
              {NUME_ZI[z]}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="salturi">
        Mergi la:{' '}
        {LOCURI.map((l) => (
          <a key={l.id} href={`#${l.id}`}>
            {l.nume}
          </a>
        ))}
      </p>
      {LOCURI.map((l) => {
        const aici = cercuri.filter((c) => c.loc === l.id && c.orar)
        const zile = ZILE.filter((z) => aici.some((c) => c.orar![z]))
        const azi = zi
          ? aici
              .flatMap((c) => (c.orar![zi] ?? []).map((s) => ({ c, ...sedinta(s) })))
              .sort((a, b) => a.start - b.start || a.c.nume.localeCompare(b.c.nume, 'ro'))
          : []
        return (
          <section key={l.id} id={l.id} className="loc">
            <h2>
              {l.nume} <span>{zi ? NUME_ZI[zi].toLowerCase() : l.unde}</span>
            </h2>
            {!zi ? (
              <table className="saptamana">
                <thead>
                  <tr>
                    <th scope="col">Cerc</th>
                    {zile.map((z) => (
                      <th key={z} scope="col">
                        {NUME_ZI[z]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aici.map((c) => (
                    <tr key={c.id}>
                      <th scope="row">
                        <Link href={`/cercuri/${c.id}`}>{tipo(c.nume)}</Link>
                        <span>prof. {c.profesor}</span>
                      </th>
                      {zile.map((z) => (
                        <td key={z} data-zi={NUME_ZI[z]} data-gol={!c.orar![z] || undefined}>
                          {c.orar![z]?.map((s) => {
                            const x = sedinta(s)
                            return (
                              <p key={s}>
                                <b>{x.ore}</b> {x.grupa && <span>{tipo(x.grupa)}</span>}
                              </p>
                            )
                          })}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : azi.length ? (
              <ol className="zi">
                {azi.map((x) => (
                  <li key={x.c.id + x.ore}>
                    <b>{x.ore}</b>
                    <Link href={`/cercuri/${x.c.id}`}>{tipo(x.c.nume)}</Link>
                    <span>{tipo(x.grupa)}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p>Nu sunt ore în orar în această zi.</p>
            )}
          </section>
        )
      })}
    </div>
  )
}
