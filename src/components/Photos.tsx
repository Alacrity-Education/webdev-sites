'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

export type Photo = { id?: string; image: Media; name?: string; detail?: string }

/** Photos in a grid. Pressing one opens it larger, with previous and next (arrow keys work too). */
export const Photos: React.FC<{ photos: Photo[]; heading?: 'h2' | 'h3' }> = ({ photos, heading: Name = 'h3' }) => {
  const box = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const photo = at === null ? undefined : photos[at]
  const step = (by: number) => setAt((i) => (i === null ? i : (i + by + photos.length) % photos.length))

  useEffect(() => {
    if (at !== null && !box.current?.open) box.current?.showModal()
  }, [at])

  return (
    <>
      <ul className={photos.some((p) => p.name) ? 'photos photos-named' : 'photos'}>
        {photos.map((p, i) => (
          <li id={p.id} key={p.image.id}>
            <button aria-label={`Mărește fotografia: ${p.image.alt}`} onClick={() => setAt(i)} type="button">
              <Picture media={p.image} />
            </button>
            {p.name && <Name>{p.name}</Name>}
            {p.detail && <p>{p.detail}</p>}
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Fotografie mărită"
        className="viewer"
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (photos.length < 2) return
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        ref={box}
      >
        {photo && (
          <div>
            <Picture key={photo.image.id} media={photo.image} priority />
            <p aria-live="polite">{photo.image.alt}</p>
            <div className="viewer-bar">
              {photos.length > 1 && (
                <>
                  <button className="btn btn-line" onClick={() => step(-1)} type="button">
                    Înapoi
                  </button>
                  <button className="btn btn-line" onClick={() => step(1)} type="button">
                    Înainte
                  </button>
                  <span>
                    {(at ?? 0) + 1} din {photos.length}
                  </span>
                </>
              )}
              <button className="btn" onClick={() => box.current?.close()} type="button">
                Închide
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
