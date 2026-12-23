'use client'
import React, { useEffect, useMemo, useState } from 'react'
import type { Battery, Use } from '@/data/catalog'
import { BatteryTable } from './BatteryTable'
import { Md } from './Md'

export type Row = Battery & { brand: string }

const USES: [Use, string][] = [
  ['auto', 'Baterii auto'],
  ['camion', 'Baterii camion și utilaje'],
  ['moto', 'Baterii moto'],
  ['motocultor', 'Baterii motocultor'],
  ['stationare', 'Baterii tracțiune și staționare'],
]
/** A typed capacity also finds its neighbours, up to this many Ah away. */
const NEAR = 3

export const FinderClient: React.FC<{ rows: Row[]; priceNote: string }> = ({ rows, priceNote }) => {
  const [ah, setAh] = useState('')
  const [brand, setBrand] = useState('')
  const [use, setUse] = useState('')
  const reset = () => {
    setAh('')
    setBrand('')
    setUse('')
  }

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('ah')
    if (q && /^\d{1,3}$/.test(q)) setAh(q)
    // The menu links to #auto, #camion…: show the whole list again, so the section is there.
    const jump = () => {
      reset()
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    }
    window.addEventListener('hashchange', jump)
    return () => window.removeEventListener('hashchange', jump)
  }, [])

  const brands = useMemo(() => [...new Set(rows.map((r) => r.brand))], [rows])
  const n = Number(ah) || 0
  const near = (r: Row) => {
    if (!n) return true
    // A range such as "4–40 Ah" counts for every capacity inside it.
    const [from, to] = r.ahText?.match(/\d+/g)?.map(Number) ?? [r.ah, r.ah]
    return from != null && to != null && n >= from - NEAR && n <= to + NEAR
  }
  const found = rows
    .filter((r) => near(r) && (!brand || r.brand === brand || r.name.includes(brand)) && (!use || r.use === use))
    .sort((a, b) => (a.ah ?? 999) - (b.ah ?? 999) || a.name.localeCompare(b.name))
  const active = ah || brand || use

  return (
    <section className="band">
      <div className="wrap stack">
        <form className="finder" onSubmit={(e) => e.preventDefault()}>
          <label>
            Capacitate (Ah)
            <input inputMode="numeric" max={300} min={1} onChange={(e) => setAh(e.target.value)} placeholder="de ex. 74" type="number" value={ah} />
          </label>
          <label>
            Marcă
            <select onChange={(e) => setBrand(e.target.value)} value={brand}>
              <option value="">Toate</option>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            Utilizare
            <select onChange={(e) => setUse(e.target.value)} value={use}>
              <option value="">Toate</option>
              {USES.map(([k, label]) => (
                <option key={k} value={k}>
                  {label.replace(/^Baterii (.)/, (_, c: string) => c.toUpperCase())}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-line" disabled={!active} onClick={reset} type="button">
            Toată lista
          </button>
        </form>
        <p aria-live="polite" className="found">
          <strong>{found.length === 1 ? 'Un tip' : found.length === 0 ? 'Niciun tip' : `${found.length}${found.length % 100 > 19 || (found.length % 100 === 0) ? ' de' : ''} tipuri`}</strong>
          {n > 0 && ` între ${Math.max(1, n - NEAR)} și ${n + NEAR} Ah`}
          {found.length === 0 && '. Sunați la 0742 481 877 pentru o ofertă.'}
        </p>
        {USES.map(([k, label]) => {
          const items = found.filter((r) => r.use === k)
          return items.length ? (
            <section className="use" id={k} key={k}>
              <h2>{label}</h2>
              <p className="price-note">
                <Md>{priceNote}</Md>
              </p>
              <BatteryTable items={items} label={label} />
            </section>
          ) : null
        })}
      </div>
    </section>
  )
}
