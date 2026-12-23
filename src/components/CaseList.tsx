'use client'
import React, { useState } from 'react'
import type { Case } from '@/types'
import { Lightbox } from './Lightbox'
import { Photo } from './Photo'
import { TeethRow } from './TeethRow'

const SIZE = { width: 1200, height: 678 }
const FILTERS = [
  { key: 'all', label: 'Toate' },
  { key: 'emax', label: 'Ceramică e-max' },
  { key: 'metal', label: 'Metalo-ceramică' },
] as const

/** Every case with its first and last photo; a click opens all the photos of that case. */
export const CaseList: React.FC<{ base: string; cases: Case[] }> = ({ base, cases }) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all')
  const [open, setOpen] = useState<{ case: Case; at: number } | null>(null)
  const has = (c: Case, key: string) => key === 'all' || c.material.some((m) => m === key)
  const caption = (c: Case, i: number) => [`Cazul ${c.n}: ${c.title}`, c.photos[i]!.label?.toLowerCase()].filter(Boolean).join(', ')

  return (
    <>
      <div aria-label="Filtrați după material" className="filters" role="group">
        {FILTERS.map((f) => (
          <button aria-pressed={filter === f.key} key={f.key} onClick={() => setFilter(f.key)} type="button">
            {f.label} <span>{cases.filter((c) => has(c, f.key)).length}</span>
          </button>
        ))}
      </div>
      <ol className="cases">
        {cases.map((c) => {
          const last = c.photos.length - 1
          const first = c.photos[0]!.label ? 0 : last - 1
          return (
            <li hidden={!has(c, filter)} id={`caz-${c.n}`} key={c.n}>
              <div className="case-text">
                <p className="case-no">Cazul {c.n}</p>
                <h2>{c.title}</h2>
                <TeethRow teeth={c.teeth} />
                {c.photos.length > 2 && (
                  <button className="link" onClick={() => setOpen({ case: c, at: 0 })} type="button">
                    Toate cele {c.photos.length} fotografii<span className="sr"> ale cazului {c.n}</span>
                  </button>
                )}
              </div>
              <div className="case-photos">
                {(first < 0 ? [last] : [first, last]).map((i) => (
                  <button key={i} onClick={() => setOpen({ case: c, at: i })} type="button">
                    <span className="sr">Mărește: </span>
                    <Photo photo={{ ...SIZE, src: base + c.photos[i]!.file, alt: caption(c, i) }}>
                      <span className="photo-gone">Fotografia nu s-a încărcat</span>
                    </Photo>
                    {c.photos[i]!.label && <span aria-hidden="true" className="case-label">{c.photos[i]!.label}</span>}
                  </button>
                ))}
              </div>
            </li>
          )
        })}
      </ol>
      <Lightbox
        at={open ? open.at : null}
        onClose={() => setOpen(null)}
        slides={open ? open.case.photos.map((p, i) => ({ ...SIZE, src: base + p.file, caption: caption(open.case, i) })) : []}
      />
    </>
  )
}
