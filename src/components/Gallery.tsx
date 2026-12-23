'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'

type Strings = { zoom: string; photo: string; prev: string; next: string; close: string; of: string }

/** Captioned photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape.
 *  `papers` shows documents whole, on white, instead of cropping them. */
export function Gallery({ photos, papers, strings: t }: { photos: Photo[]; papers?: boolean; strings: Strings }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={papers ? 'gallery papers' : 'gallery'}>
        {photos.map((p, n) => (
          <li key={p.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              {/* The caption names the button, so the picture itself is silent. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
              <span className="sr">{t.zoom}: </span>
              <span className="cap">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={t.photo}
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
            <img alt={current.alt} height={current.height} key={current.id} src={current.url} width={current.width} />
            <figcaption aria-live="polite">
              {current.caption}{' '}
              <span className="muted">
                ({at! + 1} {t.of} {photos.length})
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          {photos.length > 1 && (
            <>
              <button className="btn btn-line" onClick={() => move(-1)} type="button">
                {t.prev}
              </button>
              <button className="btn btn-line" onClick={() => move(1)} type="button">
                {t.next}
              </button>
            </>
          )}
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            {t.close}
          </button>
        </div>
      </dialog>
    </>
  )
}
