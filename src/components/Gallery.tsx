'use client'

import React, { useState } from 'react'
import type { Photo } from '@/types'
import { Lightbox } from './Lightbox'

/** Photos that open enlarged. `models`: equal cards with the model's name under each photo. */
export function Gallery({ photos, models }: { photos: Photo[]; models?: boolean }) {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className={models ? 'cards' : 'gallery'}>
        {photos.map((p, n) => (
          <li key={p.image.id}>
            <button className="zoom" onClick={() => setAt(n)} type="button">
              <span className="sr">Măriți fotografia: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} style={p.focus ? { objectPosition: p.focus } : undefined} width={p.image.width} />
            </button>
            {models && p.caption && <h3>{p.caption}</h3>}
          </li>
        ))}
      </ul>
      {at !== null && (
        <Lightbox
          onClose={() => setAt(null)}
          slides={photos.map((p) => ({ url: p.image.url, alt: p.image.alt, caption: p.caption ?? p.image.alt, width: p.image.width, height: p.image.height }))}
          start={at}
        />
      )}
    </>
  )
}
