'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'
import { joined } from './Md'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape.
 *  `tiles` is an even grid with the model under each photo; `square` is the same for square pictures;
 *  `row` keeps the shape of every photo, for finished projects. */
export function Gallery({ photos, shape = 'tiles', label }: { photos: Photo[]; shape?: 'tiles' | 'square' | 'row'; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={`gallery gallery-${shape}`}>
        {photos.map((p, n) => (
          <li key={p.image.id} style={{ '--r': p.image.width / p.image.height } as React.CSSProperties}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">Măriți fotografia: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} className={shape === 'tiles' && p.image.width === p.image.height ? 'whole' : undefined} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </button>
            {shape !== 'row' && (
              <p>
                <strong>{joined(p.name)}</strong>
                {p.detail && <span>{joined(p.detail)}</span>}
              </p>
            )}
          </li>
        ))}
      </ul>
      <dialog
        aria-label={`Fotografie mărită: ${label}`}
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
              <strong>{joined(current.name)}</strong>
              {current.detail && `, ${joined(current.detail)}`} <span className="muted">({at! + 1} din {photos.length})</span>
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
