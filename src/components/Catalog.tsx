'use client'
import React, { useState } from 'react'
import { BRANDS, CATEGORIES } from '@/data/catalog'
import { type CardData, MachineCard } from './MachineCard'

/** All machines, grouped by the work they do, with a choice of brand. Without JavaScript the full list is shown. */
export const Catalog: React.FC<{ machines: CardData[] }> = ({ machines }) => {
  const [brand, setBrand] = useState('')
  const brands = Object.keys(BRANDS).filter((b) => machines.some((m) => m.brand === b))
  const shown = machines.filter((m) => !brand || m.brand === brand)
  const groups = CATEGORIES.map((c) => ({ ...c, items: shown.filter((m) => m.category === c.id) })).filter((g) => g.items.length)
  return (
    <>
      <div className="filter">
        <div aria-label="Alegeți marca" className="chips" role="group">
          {['', ...brands].map((b) => (
            <button aria-pressed={brand === b} key={b} onClick={() => setBrand(b)} type="button">
              {b ? BRANDS[b] : 'Toate mărcile'}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="muted">
          {shown.length === 1 ? 'Un utilaj' : `${shown.length} ${shown.length > 19 ? 'de ' : ''}utilaje`}
        </p>
      </div>
      <nav aria-label="Tipuri de utilaje">
        <ul className="jump">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{g.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <section className="group" id={g.id} key={g.id}>
          <h2>{g.label}</h2>
          <ul className="cards">
            {g.items.map((m) => (
              <MachineCard key={m.slug} machine={m} />
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
