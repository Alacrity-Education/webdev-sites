'use client'
import React, { useId, useState } from 'react'
import type { Lang } from '@/types'
import { plain, T } from '@/utilities/labels'
import { type Card, ProductCard } from './ProductCard'

type Option = { id: string; label: string }

/**
 * A grid of products with a search box and filters. All cards are in the page
 * from the start, so it works without scripts too; `quiet` shows none until
 * something is typed.
 */
export const Catalog: React.FC<{ cards: Card[]; lang: Lang; kinds?: Option[]; classes?: string[]; quiet?: boolean; search?: boolean }> = ({
  cards,
  lang,
  kinds = [],
  classes = [],
  quiet,
  search,
}) => {
  const t = T[lang]
  const id = useId()
  const [text, setText] = useState('')
  const [kind, setKind] = useState('')
  const [cls, setCls] = useState('')
  const words = plain(text).split(/\s+/).filter(Boolean)
  const shown = cards.filter(
    (c) => (!kind || c.kind === kind) && (!cls || c.cls === cls) && words.every((w) => (c.hay ?? '').includes(w)),
  )
  const visible = !quiet || words.length > 0
  const filter = (label: string, options: Option[], value: string, set: (v: string) => void) =>
    options.length > 1 && (
      <div aria-label={label} className="chips" role="group">
        <span aria-hidden="true" className="chips-label">
          {label}
        </span>
        {[{ id: '', label: t.all }, ...options].map((o) => (
          <button aria-pressed={value === o.id} key={o.id} onClick={() => set(o.id)} type="button">
            {o.label}
          </button>
        ))}
      </div>
    )
  return (
    <div className="catalog">
      {search && (
        <div className="search">
          <label htmlFor={id}>{t.search}</label>
          <input autoComplete="off" id={id} onChange={(e) => setText(e.target.value)} placeholder={t.example} type="search" value={text} />
        </div>
      )}
      {filter(t.type, kinds, kind, setKind)}
      {filter(
        t.cls,
        classes.map((c) => ({ id: c, label: c })),
        cls,
        setCls,
      )}
      {(search || kinds.length > 1) && (
        <p aria-live="polite" className="count">
          {visible ? shown.length ? t.count(shown.length) : t.none : ''}
        </p>
      )}
      {visible && shown.length > 0 && (
        <ul className="cards">
          {shown.map((c) => (
            <ProductCard card={c} key={c.href} />
          ))}
        </ul>
      )}
    </div>
  )
}
