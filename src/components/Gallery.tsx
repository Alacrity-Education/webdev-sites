'use client'

import React, { useState } from 'react'
import type { Photo } from '@/types'
import { Lightbox } from './Lightbox'

/** Captioned photos that open enlarged. */
export function Gallery({ photos, numbered }: { photos: Photo[]; numbered?: boolean }) {
  const [at, setAt] = useState<number | null>(null)
  const List = numbered ? 'ol' : 'ul'

  return (
    <>
      <List className="gallery">
        {photos.map((p, n) => (
          <li key={p.image.id}>
            <button onClick={() => setAt(n)} type="button">
              <span className="sr">Kép nagyítása: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} className={p.image.height / p.image.width > 1 ? 'whole' : undefined} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </button>
            {p.caption && (
              <p>
                {numbered && <strong>{n + 1}. </strong>}
                {p.caption}
              </p>
            )}
          </li>
        ))}
      </List>
      <Lightbox at={at} photos={photos} setAt={setAt} />
    </>
  )
}
