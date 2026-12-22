'use client'
import React, { useMemo, useState } from 'react'

import type { DocItem } from './content'
import { fold } from './fold'
import { nb } from './ui'

/** One file: the title is the link. Several files: each has its own link under the title. */
export const DocRows: React.FC<{ items: DocItem[] }> = ({ items }) => (
  <ul className="docs">
    {items.map((d) => {
      const one = d.files.length === 1 ? d.files[0]! : undefined
      return (
        <li key={d.title + (d.meta ?? '') + d.files[0]!.href}>
          <span className="docs__title">
            {one ? (
              <a href={one.href}>
                {nb(d.title)} <span className="docs__type">({one.label})</span>
              </a>
            ) : (
              nb(d.title)
            )}
            {!one && (
              <span className="docs__files">
                {d.files.map((f) => (
                  <a key={f.href + f.label} href={f.href}>
                    {f.label}
                    <span className="sr-only">: {d.title}</span>
                  </a>
                ))}
              </span>
            )}
          </span>
          {d.meta && <span className="docs__meta">{nb(d.meta)}</span>}
        </li>
      )
    })}
  </ul>
)

/** The same list with a text filter that ignores diacritics. */
export const DocFilter: React.FC<{ items: DocItem[] }> = ({ items }) => {
  const [q, setQ] = useState('')
  const found = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    return items.filter((d) => {
      const text = fold(`${d.title} ${d.meta ?? ''}`)
      return words.every((w) => text.includes(w))
    })
  }, [items, q])
  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Caută în titluri
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </form>
      <p className="count" aria-live="polite">
        {found.length === 0
          ? 'Niciun buletin găsit. Încearcă alt cuvânt.'
          : found.length === 1
            ? '1 buletin'
            : `${found.length}${found.length % 100 === 0 || found.length % 100 > 19 ? ' de' : ''} buletine`}
      </p>
      <DocRows items={found} />
    </>
  )
}
