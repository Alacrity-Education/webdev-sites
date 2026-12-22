'use client'
import React, { useEffect, useState } from 'react'

import { NIVEL, ZILE, minute, potrivit, type Rand } from './date'
import { FaraOrar } from './Orare'
import { tipo } from './Text'

/** 20 de grupe, 101 grupe, 120 de grupe. */
const cuDe = (n: number) => (n >= 20 && (n % 100 >= 20 || n % 100 === 0) ? `${n} de` : `${n}`)
const VARSTE = Array.from({ length: 16 }, (_, i) => i + 4)

/** Filters every group by place, age and day. With nothing chosen it shows `children`, the full list. */
export function CautaCerc({ randuri, locuri, children }: { randuri: Rand[]; locuri: { slug: string; nume: string }[]; children: React.ReactNode }) {
  const [loc, setLoc] = useState('craiova')
  const [varsta, setVarsta] = useState('')
  const [zi, setZi] = useState('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    if (locuri.some((l) => l.slug === q.get('loc'))) setLoc(q.get('loc')!)
    if (VARSTE.includes(Number(q.get('varsta')))) setVarsta(q.get('varsta')!)
    if (/^[0-5]$/.test(q.get('zi') ?? '')) setZi(q.get('zi')!)
  }, [locuri])

  const schimba = (l: string, v: string, z: string) => {
    setLoc(l)
    setVarsta(v)
    setZi(z)
    const q = new URLSearchParams()
    if (l !== 'craiova') q.set('loc', l)
    if (v) q.set('varsta', v)
    if (z) q.set('zi', z)
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)
  }

  const activ = loc !== 'craiova' || varsta !== '' || zi !== ''
  const ani = Number(varsta)
  const gasite = randuri.filter(
    (r) =>
      r.loc === loc &&
      (zi === '' || r.zi === Number(zi)) &&
      (varsta === '' || potrivit(r, ani)),
  )
  const cercuri = [...new Map(gasite.map((r) => [r.cerc, r])).values()]
  const locNume = locuri.find((l) => l.slug === loc)!.nume

  const areOrar = randuri.some((r) => r.loc === loc)

  return (
    <>
      <form className="cauta" onSubmit={(e) => e.preventDefault()} aria-label="Caută un cerc">
        <label>Unde
          <select value={loc} onChange={(e) => schimba(e.target.value, varsta, zi)}>
            {locuri.map((l) => <option key={l.slug} value={l.slug}>{l.nume}</option>)}
          </select>
        </label>
        <label>Vârsta copilului
          <select value={varsta} onChange={(e) => schimba(loc, e.target.value, zi)}>
            <option value="">Oricare</option>
            {VARSTE.map((v) => <option key={v} value={v}>{`${v} ani`}</option>)}
          </select>
        </label>
        <label>Ziua
          <select value={zi} onChange={(e) => schimba(loc, varsta, e.target.value)}>
            <option value="">Oricare</option>
            {ZILE.map((z, i) => <option key={z} value={i}>{z}</option>)}
          </select>
        </label>
        {activ && <button type="button" className="buton buton-2" onClick={() => schimba('craiova', '', '')}>Arată toate cercurile</button>}
      </form>
      <p className="cauta-stare" role="status">
        {activ && areOrar &&
          (cercuri.length
            ? `${cercuri.length === 1 ? 'Un cerc' : `${cuDe(cercuri.length)} cercuri`} cu ${gasite.length === 1 ? 'o grupă potrivită' : `${cuDe(gasite.length)} grupe potrivite`}, ${locNume}`
            : `Nicio grupă potrivită în orarul de la ${locNume}. Încearcă altă zi sau altă vârstă.`)}
      </p>
      {activ && !areOrar ? (
        <FaraOrar slug={loc} nume={locNume} />
      ) : activ ? (
        <ul className="rezultate">
          {cercuri.map((c) => (
            <li key={c.cerc}>
              <h2><a href={c.url}>{tipo(c.nume)}</a></h2>
              <ul>
                {gasite
                  .filter((r) => r.cerc === c.cerc)
                  .sort((a, b) => a.zi - b.zi || minute(a.start) - minute(b.start))
                  .map((r) => (
                    <li key={r.prof + r.g + r.zi + r.start}>
                      <strong>{ZILE[r.zi]} {tipo(`${r.start}–${r.end}`)}</strong>
                      <span>{[r.fel, tipo(r.varsta), NIVEL[r.nivel]].filter(Boolean).join(', ')}</span>
                      <span>{tipo(r.unde)}</span>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        children
      )}
    </>
  )
}
