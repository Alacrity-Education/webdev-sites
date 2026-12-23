'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { cate, DOMENII, LOCURI, NUME_ZI, ZILE, type Cerc, type Domeniu } from './cercuri'
import { tipo } from './Text'

export type Rezumat = Pick<Cerc, 'id' | 'nume' | 'loc' | 'domeniu' | 'profesor' | 'grupe' | 'orar'>

/** All clubs by town. Without JavaScript the whole list is there; with it, one field can be chosen (?domeniu=muzica). */
export const Lista: React.FC<{ cercuri: Rezumat[] }> = ({ cercuri }) => {
  const [ales, setAles] = useState<Domeniu | ''>('')
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get('domeniu')
    if (DOMENII.some((x) => x.id === d)) setAles(d as Domeniu)
  }, [])
  const alege = (d: Domeniu | '') => {
    setAles(d)
    window.history.replaceState(null, '', d ? `?domeniu=${d}` : window.location.pathname)
  }
  const vizibile = cercuri.filter((c) => !ales || c.domeniu === ales)

  return (
    <div className="container">
      <fieldset className="alegere">
        <legend>Domeniul</legend>
        <div>
          {[{ id: '' as const, nume: 'Toate' }, ...DOMENII].map((d) => (
            <button key={d.id} type="button" aria-pressed={ales === d.id} onClick={() => alege(d.id)}>
              {d.nume}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="ascuns" role="status">
        {cate(vizibile.length)}
      </p>
      {LOCURI.map((l) => {
        const aici = vizibile.filter((c) => c.loc === l.id)
        return (
          <section key={l.id} id={l.id} className="loc">
            <h2>
              {l.nume} <span>{l.unde}</span>
            </h2>
            {aici.length ? (
              <ul className="carduri">
                {aici.map((c) => (
                  <li key={c.id} className="card">
                    <h3>
                      <Link href={`/cercuri/${c.id}`}>{tipo(c.nume)}</Link>
                    </h3>
                    <p>prof. {c.profesor}</p>
                    <dl>
                      <div>
                        <dt>Grupe</dt>
                        <dd>{c.grupe ? tipo(c.grupe) : 'întreabă la Palat pentru ce vârstă este'}</dd>
                      </div>
                      <div>
                        <dt>Zile</dt>
                        <dd>
                          {c.orar
                            ? ZILE.filter((z) => c.orar![z])
                                .map((z) => NUME_ZI[z].toLowerCase())
                                .join(', ')
                            : 'întreabă la Palat când are loc'}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Aici nu există cercuri din acest domeniu.</p>
            )}
          </section>
        )
      })}
    </div>
  )
}
