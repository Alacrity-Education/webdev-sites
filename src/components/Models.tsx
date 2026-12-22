'use client'
import React, { useId, useState } from 'react'
import type { Catalog } from '@/types'
import { count } from '@/utilities/siteMetadata'
import { Cutout } from './Cutout'
import { plainClick, Viewer } from './Viewer'

const number = (s: string) => parseFloat(s.replace(',', '.'))

/** All models of a kind: a grid to look through, one measure to filter by, the company's card on click. */
export const Models: React.FC<{ catalog: Pick<Catalog, 'one' | 'filter' | 'models'>; email: string }> = ({ catalog, email }) => {
  const { one, filter, models } = catalog
  const id = useId()
  const [want, setWant] = useState('')
  const [at, setAt] = useState<number | null>(null)
  const measure = (m: Catalog['models'][number]) => m.measures.find(([k]) => k === filter?.measure)?.[1]
  const values = [...new Set(models.map(measure).filter((v) => v !== undefined))].sort((a, b) => number(a) - number(b))
  const shown = want ? models.filter((m) => measure(m) === want) : models

  return (
    <>
      <div className="models-bar">
        <p aria-live="polite" className="models-count">
          {count(shown.length).replace(/^1 modele$/, '1 model')}
        </p>
        {filter && (
          <p className="filter">
            <label htmlFor={id}>{filter.label}</label>
            <select id={id} onChange={(e) => setWant(e.target.value)} value={want}>
              <option value="">toate</option>
              {values.map((v) => (
                <option key={v} value={v}>
                  {v} mm
                </option>
              ))}
            </select>
          </p>
        )}
      </div>
      <ul className="models">
        {shown.map((m, i) => (
          <li key={m.code}>
            <a href={m.url} onClick={(e) => plainClick(e, () => setAt(i))}>
              <Cutout alt={`${one} ${m.code}`} model={m} />
              <strong className="model-code">{m.code}</strong>
              <span className="sr">, vedeți fișa mare</span>
            </a>
            <p className="model-data">
              {m.measures.map(([k, v]) => (
                <span key={k}>
                  <b>{k}</b> {v}
                </span>
              ))}
            </p>
            {(m.mount || m.material) && <p className="model-note">{[m.mount && `prindere ${m.mount}`, m.material].filter(Boolean).join(', ')}</p>}
            {m.note && <p className="model-note">{m.note}</p>}
          </li>
        ))}
      </ul>
      <Viewer
        at={at}
        email={email}
        setAt={setAt}
        slides={shown.map((m) => ({ ...m, alt: `Fișa modelului ${m.code}: fotografie și tabel cu dimensiuni`, title: `${one} ${m.code}`, ask: `Întrebare despre modelul ${m.code}` }))}
      />
    </>
  )
}
