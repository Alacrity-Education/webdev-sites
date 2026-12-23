'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" sizes={n === 0 ? '(max-width: 1024px) 100vw, 600px' : '(max-width: 768px) 50vw, 350px'} src={p.image.url} srcSet={p.image.srcSet} width={p.image.width} />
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={current.image.alt} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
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
