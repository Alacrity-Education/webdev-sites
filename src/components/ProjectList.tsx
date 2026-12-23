'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

type Item = { slug: string; title: string; short: string; products: string[]; image: Media; count: number }
type Filter = { id: string; label: string; count: number }

export const ProjectList: React.FC<{ items: Item[]; filters?: Filter[]; level: 'h2' | 'h3' }> = ({ items, filters, level: H }) => {
  const [only, setOnly] = useState<string | null>(null)
  const shown = items.filter((i) => !only || i.products.includes(only))
  return (
    <>
      {filters && (
        <div aria-label="Filtrați proiectele după tip" className="filters" role="group">
          {[{ id: null, label: 'Toate', count: items.length }, ...filters].map((f) => (
            <button aria-pressed={only === f.id} key={f.label} onClick={() => setOnly(f.id)} type="button">
              {f.label} <span>{f.count}</span>
            </button>
          ))}
          <p aria-live="polite" className="sr">
            {shown.length} {shown.length >= 20 ? 'de ' : ''}proiecte afișate
          </p>
        </div>
      )}
      <ul className="cards">
        {shown.map((p) => (
          <li className="card" key={p.slug}>
            <Picture media={{ ...p.image, alt: '' }} />
            <H>
              <Link href={`/proiecte/${p.slug}`}>{p.title}</Link>
            </H>
            <p>{p.short}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
