'use client'
import React, { useState } from 'react'
import type { Work } from '@/data/works'

const KINDS = ['Încălzire', 'Ventilație', 'Climatizare', 'Sanitare', 'Electrice', 'Incendiu', 'Mentenanță și service']

export const WorkList: React.FC<{ items: Work[]; filter?: boolean }> = ({ items, filter }) => {
  const [kind, setKind] = useState<string | null>(null)
  const shown = kind ? items.filter((w) => w.kinds.includes(kind)) : items
  const count = (k: string) => items.filter((w) => w.kinds.includes(k)).length
  return (
    <>
      {filter && (
        <div className="filter">
          <p id="filtru">Arată după instalație</p>
          <ul aria-labelledby="filtru">
            {[null, ...KINDS].map((k) => (
              <li key={k ?? 'toate'}>
                <button aria-pressed={kind === k} onClick={() => setKind(k)} type="button">
                  {k ?? 'Toate'} <span>{k ? count(k) : items.length}</span>
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="sr">
            {kind ? `${shown.length} din ${items.length}` : ''}
          </p>
        </div>
      )}
      <ul className="works">
        {shown.map((w) => (
          <li key={w.name}>
            <h3>{w.name}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
