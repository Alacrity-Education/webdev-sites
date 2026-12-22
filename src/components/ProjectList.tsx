'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import type { Kind } from '@/types'

export type Card = { slug: string; title: string; when: string; materials: string; kind: Kind; image: { url: string; width: number; height: number } }

export const Cards: React.FC<{ cards: Card[]; level?: 'h2' | 'h3' }> = ({ cards, level: H = 'h3' }) => (
  <ul className="cards">
    {cards.map((c) => (
      <li key={c.slug}>
        <Link className="card" href={`/proiecte/${c.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" decoding="async" height={c.image.height} loading="lazy" src={c.image.url} width={c.image.width} />
          <H>{c.title}</H>
          <p>{c.materials}</p>
          <p className="muted">{c.when}</p>
        </Link>
      </li>
    ))}
  </ul>
)

const KINDS: [Kind | null, string][] = [
  [null, 'Toate'],
  ['casa', 'Case'],
  ['apartament', 'Apartamente'],
  ['bucatarie', 'Bucătării'],
  ['camera', 'Băi, dormitoare, camere de tineret'],
]

/** All projects, with buttons that keep one kind. */
export function ProjectFilter({ cards }: { cards: Card[] }) {
  const [kind, setKind] = useState<Kind | null>(null)
  const shown = kind ? cards.filter((c) => c.kind === kind) : cards
  return (
    <>
      <div aria-label="Arată doar" className="filter" role="group">
        {KINDS.map(([k, label]) => (
          <button aria-pressed={kind === k} key={label} onClick={() => setKind(k)} type="button">
            {label} <span>{k ? cards.filter((c) => c.kind === k).length : cards.length}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr">{shown.length} proiecte afișate</p>
      <Cards cards={shown} level="h2" />
    </>
  )
}
