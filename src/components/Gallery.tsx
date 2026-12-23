'use client'

import React, { useState } from 'react'
import type { Photo } from '@/types'
import { Lightbox } from './Lightbox'

/** Captioned photos in a grid; each opens enlarged. */
export function Gallery({ photos }: { photos: Photo[] }) {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className="cards">
        {photos.map((p, n) => (
          <li className="card" key={p.image.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            <p>
              <button onClick={() => setAt(n)} type="button">
                <span className="sr">Măriți fotografia: </span>
                {p.caption}
              </button>
            </p>
          </li>
        ))}
      </ul>
      <Lightbox at={at} photos={photos} setAt={setAt} />
    </>
  )
}
