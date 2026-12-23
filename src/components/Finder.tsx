'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

export type Row = { slug: string; name: string; series: string; engine: string; push: string; torque: string; weight: string; kg: number; nm: number; img?: string }
const ORDERS = { series: 'serie', light: 'greutate, crescător', strong: 'cuplu, descrescător' }
type Order = keyof typeof ORDERS

/** The Beretta models: choose a series, order by weight or torque. All rows are in the page without scripts. */
export function Finder({ rows, series }: { rows: Row[]; series: string[] }) {
  const [only, setOnly] = useState('')
  const [order, setOrder] = useState<Order>('series')
  // Links from the home page carry the series: /produse/beretta#seria-4
  useEffect(() => {
    const read = () => {
      const s = location.hash.match(/^#seria-(\d+)$/)?.[1]
      if (s && series.includes(s)) {
        setOnly(s)
        document.getElementById('modele')?.scrollIntoView()
      }
    }
    read()
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [series])
  const list = rows
    .filter((r) => !only || r.series === only)
    .sort((a, b) => (order === 'light' ? a.kg - b.kg : order === 'strong' ? b.nm - a.nm : 0))
  return (
    <div className="finder">
      <div className="finder-bar">
        <div aria-label="Serie" className="chips" role="group">
          <button aria-pressed={!only} onClick={() => setOnly('')} type="button">
            Toate
          </button>
          {series.map((s) => (
            <button aria-pressed={only === s} id={`seria-${s}`} key={s} onClick={() => setOnly(s)} type="button">
              Seria {s}
            </button>
          ))}
        </div>
        <label>
          Ordonați după{' '}
          <select onChange={(e) => setOrder(e.target.value as Order)} value={order}>
            {Object.entries(ORDERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="muted">
        {list.length} {list.length === 1 ? 'model' : list.length < 20 ? 'modele' : 'de modele'}
      </p>
      <ul className="models">
        {list.map((r) => (
          <li key={r.slug}>
            <Link href={`/produse/beretta/${r.slug}`}>
              <span className="model-pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {r.img ? <img alt="" decoding="async" height={345} loading="lazy" src={r.img} width={270} /> : <span>Fără fotografie</span>}
              </span>
              <span className="model-name">Beretta {r.name}</span>
            </Link>
            <dl>
              <div>
                <dt>Greutate</dt>
                <dd>{r.weight}</dd>
              </div>
              <div>
                <dt>Cuplu / rotații</dt>
                <dd>{r.torque}</dd>
              </div>
              <div>
                <dt>Apăsare / ridicare</dt>
                <dd>{r.push}</dd>
              </div>
              <div>
                <dt>Motor</dt>
                <dd>{r.engine}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
