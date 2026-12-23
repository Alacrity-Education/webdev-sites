'use client'

import React, { useState } from 'react'
import type { Item } from '@/types'
import { Lightbox, type Slide } from './Lightbox'
import { Shot, shotURL } from './Shot'

export const lei = (n: number) => `${n.toLocaleString('ro-RO', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })} RON`

const slidesOf = (i: Item): Slide[] => [
  ...(i.shot ? [{ url: shotURL(i.shot[0]), alt: i.name, caption: i.name, width: i.shot[1], height: i.shot[2] }] : []),
  ...(i.sheets ?? []).map((s) => ({ url: shotURL(s.shot[0]), alt: `${s.label}: ${i.name}`, caption: `${i.name}: ${s.label.toLowerCase()}`, width: s.shot[1], height: s.shot[2] })),
]

const Facts: React.FC<{ item: Item }> = ({ item }) => {
  const rows = [
    ['Secțiune', item.section],
    ['Dimensiune', item.size],
    ['Profil', item.profile],
  ].filter((r) => r[1])
  return rows.length ? (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  ) : null
}

/** Articles of a category. `tint`: the background of the lifting gear's pictures. With enough different sections a selector narrows the list. */
export function Items({ items, priced, tint }: { items: Item[]; priced: boolean; tint?: boolean }) {
  const [section, setSection] = useState('')
  const [open, setOpen] = useState<Item | null>(null)
  const count = new Map<string, number>()
  for (const i of items) if (i.section) count.set(i.section, (count.get(i.section) ?? 0) + 1)
  const sections = [...count].sort((a, b) => parseFloat(a[0].replace(',', '.')) - parseFloat(b[0].replace(',', '.')) || a[0].localeCompare(b[0], 'ro'))
  const shown = section ? items.filter((i) => i.section === section) : items
  return (
    <>
      {items.length > 20 && sections.length > 2 && (
        <p className="filter">
          <label>
            Secțiune{' '}
            <select onChange={(e) => setSection(e.target.value)} value={section}>
              <option value="">Toate ({items.length})</option>
              {sections.map(([s, n]) => (
                <option key={s} value={s}>
                  {s} ({n})
                </option>
              ))}
            </select>
          </label>
          <span aria-live="polite">{shown.length === 1 ? 'Un articol' : `${shown.length} ${shown.length % 100 > 19 || (shown.length > 100 && shown.length % 100 === 0) ? 'de ' : ''}articole`}</span>
        </p>
      )}
      <ul className={tint ? 'items tint' : 'items'}>
        {shown.map((i) => (
          <li id={i.id} key={i.id}>
            <div className="shot">{i.shot ? <Shot alt={i.name} shot={i.shot} /> : <span className="muted">fără imagine</span>}</div>
            <h3>{i.name}</h3>
            {i.original && <p className="muted">În catalog: {i.original}</p>}
            <Facts item={i} />
            {priced && <p className="price">{i.price ? lei(i.price) : 'Preț la cerere'}</p>}
            {i.sheets && (
              <button className="link" onClick={() => setOpen(i)} type="button">
                Schițe și date tehnice<span className="sr"> pentru {i.name}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
      {open && <Lightbox onClose={() => setOpen(null)} slides={slidesOf(open)} start={open.shot ? 1 : 0} />}
    </>
  )
}

/** The button that opens the pictures of one automation model. */
export function Sheets({ item }: { item: Item }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="link" onClick={() => setOpen(true)} type="button">
        Schițe și imagini<span className="sr"> pentru {item.name}</span>
      </button>
      {open && <Lightbox onClose={() => setOpen(false)} slides={slidesOf(item)} start={item.shot ? 1 : 0} />}
    </>
  )
}
