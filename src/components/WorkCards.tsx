'use client'
import Link from 'next/link'
import React, { useState } from 'react'

export type CardData = {
  href: string
  title: string
  original?: string
  summary?: string
  group: string
  cover: { alt: string; small: string; large: string }
}

/** Photo cards, one link each. With `groups`, a row of buttons narrows the list. */
export const WorkCards: React.FC<{ cards: CardData[]; groups?: string[]; heading: 'h2' | 'h3' }> = ({ cards, groups, heading: H }) => {
  const [group, setGroup] = useState<string | null>(null)
  const shown = group ? cards.filter((c) => c.group === group) : cards
  return (
    <>
      {groups && (
        <div className="filter">
          <div aria-label="Show" className="filter-row" role="group">
            {[null, ...groups].map((g) => (
              <button aria-pressed={group === g} key={g ?? 'all'} onClick={() => setGroup(g)} type="button">
                {g ?? 'All'} <span>{g ? cards.filter((c) => c.group === g).length : cards.length}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr">
            {shown.length} shown
          </p>
        </div>
      )}
      <ul className="cards" data-count={cards.length}>
        {shown.map((c) => (
          <li className="card" key={c.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={c.cover.alt}
              decoding="async"
              height={540}
              loading="lazy"
              sizes="(min-width: 60rem) 24rem, (min-width: 34rem) 50vw, 100vw"
              src={c.cover.large}
              srcSet={`${c.cover.small} 400w, ${c.cover.large} 720w`}
              width={720}
            />
            <H>
              <Link href={c.href}>{c.title}</Link>
            </H>
            {c.original && (
              <p className="original" lang="ro">
                {c.original}
              </p>
            )}
            {c.summary && <p>{c.summary}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}
