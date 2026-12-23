'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'
import { Picture } from './Picture'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, kind }: { photos: Photo[]; kind?: 'big' | 'docs' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={`gallery${kind ? ` gallery-${kind}` : ''}`}>
        {photos.map((p, n) => (
          <li key={p.image.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">Măriți fotografia: </span>
              <Picture media={p.image} sizes={kind === 'big' ? '(min-width: 48rem) 34rem, 92vw' : '(min-width: 60rem) 19rem, (min-width: 48rem) 31vw, 46vw'} />
            </button>
            {p.caption && <p>{p.caption}</p>}
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Fotografie mărită"
        className="lightbox"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        ref={dialog}
      >
        {current && (
          <figure>
            <Picture key={current.image.id} media={current.image} priority sizes="92vw" />
            <figcaption aria-live="polite">
              {current.caption ?? current.image.alt} <span className="muted">({at! + 1} din {photos.length})</span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">Înapoi</button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">Înainte</button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">Închide</button>
        </div>
      </dialog>
    </>
  )
}
