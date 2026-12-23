'use client'

import React, { useState } from 'react'
import type { Media } from '@/types'
import { Lightbox } from './Lightbox'

export type Work = { title: string; text?: string; cover: Media; photos: Media[] }

/** "4 fotografii", "20 de fotografii" */
const count = (n: number) => (n === 1 ? 'o fotografie' : `${n}${n % 100 > 19 || (n % 100 === 0 && n > 0) ? ' de' : ''} fotografii`)

/** One card per work; the card opens all its photos, one by one. Only the covers load with the page. */
export function WorkCards({ works }: { works: Work[] }) {
  const [work, setWork] = useState(0)
  const [at, setAt] = useState<number | null>(null)

  return (
    <>
      <ul className="cards">
        {works.map((w, n) => (
          <li className="card" key={w.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={w.cover.alt} decoding="async" height={w.cover.height} loading="lazy" src={w.cover.url} width={w.cover.width} />
            <h3>
              <button
                onClick={() => {
                  setWork(n)
                  setAt(Math.max(0, w.photos.findIndex((p) => p.id === w.cover.id)))
                }}
                type="button"
              >
                {w.title}
                <span className="sr">, deschideți fotografiile</span>
              </button>
            </h3>
            {w.text && <p>{w.text}</p>}
            <p className="muted">{count(w.photos.length)}</p>
          </li>
        ))}
      </ul>
      <Lightbox at={at} photos={works[work]!.photos.map((image) => ({ image, caption: image.alt }))} setAt={setAt} />
    </>
  )
}
