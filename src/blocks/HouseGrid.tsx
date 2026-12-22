'use client'
import React, { useEffect, useState } from 'react'
import { Photo } from '@/components/Photo'
import { BANDS, t } from '@/strings'
import type { Lang, ShownPhoto } from '@/types'

type House = { name: string; area?: number; isNew?: boolean; photo?: ShownPhoto }

/** All models, with a filter by floor area. Without its photo, a house shows a square: the published area at one common scale. */
export const HouseGrid: React.FC<{ items: House[]; lang: Lang; filter?: boolean }> = ({ items, lang, filter }) => {
  const s = t(lang)
  const [band, setBand] = useState<number | null>(null)
  const [sorted, setSorted] = useState(false)

  // Links from other pages name a size group: /case-din-lemn#pana-la-40
  useEffect(() => {
    if (!filter) return
    const read = () => {
      const i = BANDS.findIndex((b) => `#${b.id}` === window.location.hash)
      if (i >= 0) setBand(i)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [filter])

  const inBand = (h: House, i: number) => !!h.area && h.area >= BANDS[i]!.min && h.area <= BANDS[i]!.max
  let shown = items.filter((h) => h.area && (band === null || inBand(h, band)))
  if (sorted) shown = [...shown].sort((a, b) => a.area! - b.area!)
  const without = items.filter((h) => !h.area)

  const card = (h: House) => (
    <li key={h.name}>
      <Photo photo={h.photo}>
        {h.area && (
          <span aria-hidden="true" className="house-plan">
            <span style={{ width: `calc(var(--unit) * ${Math.sqrt(h.area).toFixed(2)})` }} />
          </span>
        )}
      </Photo>
      {h.area && <span className="house-area">{h.area}&nbsp;m²</span>}
      <span className="house-name">
        {h.name}
        {h.isNew && <em className="new">{s.isNew}</em>}
      </span>
    </li>
  )

  return (
    <>
      {filter && (
        <div className="filter">
          <div aria-label={s.filter} className="chips" role="group">
            <button aria-pressed={band === null} onClick={() => setBand(null)} type="button">
              {s.all} <span>{items.length}</span>
            </button>
            {BANDS.map((b, i) => (
              <button aria-pressed={band === i} id={b.id} key={b.id} onClick={() => setBand(i)} type="button">
                {s.bands[i]} <span>{items.filter((h) => inBand(h, i)).length}</span>
              </button>
            ))}
          </div>
          <label className="check">
            <input checked={sorted} onChange={(e) => setSorted(e.target.checked)} type="checkbox" />
            {s.sort}
          </label>
        </div>
      )}
      <ul className="houses">
        {shown.map(card)}
      </ul>
      {without.length > 0 && band === null && (
        <>
          <h2 className="tiles-title">{s.noArea}</h2>
          <ul className="houses">{without.map(card)}</ul>
        </>
      )}
    </>
  )
}
