'use client'
import React, { useId, useMemo, useState } from 'react'
import type { Craft } from './types'
import { keep } from './ui'

const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const count = (n: number, one: string, many: string) =>
  `${n}${n % 100 >= 20 || (n && n % 100 === 0) ? ' de' : ''} ${n === 1 ? one : many}`

/** Zone names on the map, placed by hand in the drawing's units. */
const LABELS: [number, number, string][] = [
  [1830, 390, 'Țara Maramureșului'],
  [1440, 1010, 'Țara Lăpușului'],
  [560, 1060, 'Țara Chioarului'],
  [760, 455, 'Fisculaș'],
  [300, 610, 'Țara Codrului'],
]

/** The county, one tint per zone. The outlines are in public/harta.svg. */
export const CountyMap: React.FC<{ zone?: number; children?: React.ReactNode }> = ({ zone, children }) => (
  <svg className="county" viewBox="-20 -10 2300 1125" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((z) => (
      <use key={z} href={`/harta.svg#z${z}`} className={`zone zone-${z}${zone !== undefined && zone !== z ? ' is-off' : ''}`} />
    ))}
    {LABELS.map(([x, y, t]) => (
      <text key={t} x={x} y={y}>
        {t}
      </text>
    ))}
    {children}
  </svg>
)

export const CraftMap: React.FC<{ data: Craft }> = ({ data }) => {
  const id = useId()
  const [q, setQ] = useState('')
  const [cats, setCats] = useState<number[]>([])
  const [zone, setZone] = useState('')
  const [place, setPlace] = useState('')

  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean)
    return data.places
      .filter((p) => zone === '' || p.zone === Number(zone))
      .map((p) => ({
        ...p,
        people: p.people.filter((m) => {
          const text = plain(`${m.name} ${m.craft} ${p.name}`)
          return (!cats.length || cats.some((c) => m.cats.includes(c))) && words.every((w) => text.includes(w))
        }),
      }))
      .filter((p) => p.people.length)
  }, [data, q, cats, zone])
  const shown = place ? found.filter((p) => p.name === place) : found
  const total = shown.reduce((n, p) => n + p.people.length, 0)
  const filtered = q || cats.length || zone || place

  return (
    <div className="craft">
      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <p>
          <label htmlFor={`${id}-q`}>Căutați un nume, un obiect sau un sat</label>
          <input id={`${id}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        </p>
        <p>
          <label htmlFor={`${id}-z`}>Zona</label>
          <select
            id={`${id}-z`}
            value={zone}
            onChange={(e) => {
              setZone(e.target.value)
              setPlace('')
            }}
          >
            <option value="">Tot județul</option>
            {data.zones.map((z, i) => (
              <option key={z} value={i}>
                {z}
              </option>
            ))}
          </select>
        </p>
        <p>
          <label htmlFor={`${id}-l`}>Localitatea</label>
          <select id={`${id}-l`} value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="">Toate</option>
            {data.places
              .filter((p) => zone === '' || p.zone === Number(zone))
              .map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
          </select>
        </p>
        <fieldset>
          <legend>Meșteșugul</legend>
          {data.categories.map((c, i) => (
            <button
              key={c}
              type="button"
              className="chip"
              aria-pressed={cats.includes(i)}
              onClick={() => setCats(cats.includes(i) ? cats.filter((x) => x !== i) : [...cats, i])}
            >
              {c}
            </button>
          ))}
        </fieldset>
      </form>
      <div className="craft-body">
        <div className="craft-map">
          <CountyMap zone={zone === '' ? undefined : Number(zone)}>
            {found.map((p) => (
              <circle
                key={p.name}
                cx={p.x}
                cy={p.y}
                style={{ '--r': 11 + 5 * Math.sqrt(p.people.length) } as React.CSSProperties}
                className={p.name === place ? 'is-on' : undefined}
                onClick={() => setPlace(p.name === place ? '' : p.name)}
              >
                <title>{`${p.name}: ${p.people.length}`}</title>
              </circle>
            ))}
          </CountyMap>
          <p className="note">
            Un punct este o localitate; cu cât e mai mare, cu atât are mai mulți meșteri. Apăsați pe punct ca să vedeți numai
            meșterii de acolo.
          </p>
        </div>
        <div>
          <p className="result" aria-live="polite">
            <strong>{count(total, 'meșter', 'meșteri')}</strong> în {count(shown.length, 'localitate', 'localități')}
            {filtered && (
              <button
                type="button"
                className="reset"
                onClick={() => {
                  setQ('')
                  setCats([])
                  setZone('')
                  setPlace('')
                }}
              >
                Arătați toți meșterii
              </button>
            )}
          </p>
          {total === 0 && <p>Niciun meșter din listă nu se potrivește. Încercați alt cuvânt sau alegeți tot județul.</p>}
          {shown.map((p) => (
            <section key={p.name} className="village">
              <h3>
                {p.name} <span className="note">{data.zones[p.zone]}</span>
              </h3>
              <ul>
                {p.people.map((m) => (
                  <li key={m.name}>
                    <b>{m.name}</b>
                    <span>{keep(m.craft ? m.craft[0]!.toLowerCase() + m.craft.slice(1) : 'meșteșug neprecizat')}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
