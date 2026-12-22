'use client'

import React, { useRef, useState } from 'react'
import { T } from '@/site/strings'
import type { Lang, Photo } from '@/types'

/** Captioned photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, lang }: { photos: Photo[]; lang: Lang }) {
  const t = T[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className="gallery">
        {photos.map((p, n) => (
          <li key={p.image.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">{t.enlarge}: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt[lang]} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </button>
            <p>{p.caption}</p>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={t.large}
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
            <img alt={current.image.alt[lang]} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
            <figcaption aria-live="polite">
              {current.caption}{' '}
              <span className="muted">
                ({at! + 1} {t.of} {photos.length})
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            {t.previous}
          </button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">
            {t.next}
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            {t.close}
          </button>
        </div>
      </dialog>
    </>
  )
}
