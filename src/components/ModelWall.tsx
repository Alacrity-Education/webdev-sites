'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Colour, Model } from '@/types'
import { ModelCard } from './ModelCard'

const FILTERS: [Colour | null, string][] = [
  [null, 'Toate'],
  ['rosu', 'Granit roșu'],
  ['gri', 'Granit gri'],
  ['negru', 'Granit negru'],
  ['marmura', 'Marmură albă'],
]

/** All finished monuments, filtered by the colour of the stone. */
export const ModelWall: React.FC<{ models: Model[] }> = ({ models }) => {
  const [colour, setColour] = useState<Colour | null>(null)
  const shown = colour ? models.filter((m) => m.colours.includes(colour)) : models
  return (
    <>
      <div aria-label="Culoarea pietrei" className="filters" role="group">
        {FILTERS.map(([c, label]) => (
          <button aria-pressed={c === colour} key={label} onClick={() => setColour(c)} type="button">
            {c && <span aria-hidden="true" className={`stone stone-${c}`} />}
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr">
        {shown.length} modele
      </p>
      <ul className="cards">
        {shown.map((m) => (
          <ModelCard key={m.slug} model={m} />
        ))}
        <li className="card-note">
          <h3>Aveți altă idee?</h3>
          <p>Executăm și unicate, după preferințele și ideile clientului.</p>
          <p>
            <Link href="/contact">Spuneți-ne ce doriți</Link>
          </p>
        </li>
      </ul>
    </>
  )
}
