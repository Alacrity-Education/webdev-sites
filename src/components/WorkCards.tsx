'use client'

import React, { useState } from 'react'
import type { Media } from '@/types'
import { Lightbox } from './Lightbox'

export type Work = { title: string; cover: Media; photos: Media[] }

/** One card per building; the card opens all its photos, one by one. Only the covers load with the page. */
export function WorkCards({ works, level = 3 }: { works: Work[]; level?: 2 | 3 }) {
  const [work, setWork] = useState(0)
  const [at, setAt] = useState<number | null>(null)
  const Title = `h${level}` as const
  const { photos } = works[work]!

  return (
    <>
      <ul className="cards cards-works">
        {works.map((w, n) => (
          <li className="card" key={w.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={w.cover.alt} decoding="async" height={w.cover.height} loading="lazy" src={w.cover.url} width={w.cover.width} />
            <Title>
              <button
                onClick={() => {
                  setWork(n)
                  setAt(Math.max(0, w.photos.findIndex((p) => p.id === w.cover.id)))
                }}
                type="button"
              >
                {w.title}
                <span className="sr"> fényképek megnyitása</span>
              </button>
            </Title>
            <p>{w.photos.length} fénykép</p>
          </li>
        ))}
      </ul>
      <Lightbox at={at} photos={photos.map((image) => ({ image, caption: image.alt }))} setAt={setAt} />
    </>
  )
}
