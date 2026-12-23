'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'

/** Captioned photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape.
 *  Without JavaScript each one is a plain link to the photo. */
export function Gallery({ photos, mosaic }: { photos: Photo[]; /** First photo large, captions only when enlarged. */ mosaic?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={mosaic ? 'gallery mosaic' : 'gallery'}>
        {photos.map((p, n) => (
          <li key={p.image.id}>
            <a
              href={p.image.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(n)
                dialog.current?.showModal()
              }}
            >
              <span className="sr">Măriți: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" sizes={mosaic && !n ? '(min-width: 60rem) 38rem, 92vw' : '(min-width: 60rem) 25rem, 46vw'} className={p.image.fit} src={p.image.url} srcSet={p.image.small && `${p.image.small} 768w, ${p.image.url} ${p.image.width}w`} width={p.image.width} />
            </a>
            {!mosaic && <p>{p.caption}</p>}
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
              {current.caption}{' '}
              <span className="muted">
                ({at! + 1} din {photos.length})
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            Înapoi
          </button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">
            Înainte
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închideți
          </button>
        </div>
      </dialog>
    </>
  )
}
