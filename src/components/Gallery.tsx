'use client'

import React, { useRef, useState } from 'react'
import { T } from '@/i18n'
import type { Lang, Photo } from '@/types'
import { altOf } from './Picture'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape.
 *  Without JavaScript each one is a plain link to the photo. */
export function Gallery({ photos, lang }: { photos: Photo[]; lang: Lang }) {
  const t = T[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!
  const alt = (p: Photo) => altOf(p.image, lang)

  return (
    <>
      <ul className={photos.length === 3 ? 'gallery gallery-3' : 'gallery'}>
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
              <span className="sr">{t.enlarge}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={alt(p)} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </a>
            {p.caption && <p>{p.caption}</p>}
          </li>
        ))}
      </ul>
      <dialog
        aria-label={t.enlarged}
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
            <img alt={alt(current)} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
            <figcaption aria-live="polite">
              {current.caption ?? alt(current)}{' '}
              <span className="muted">
                ({at! + 1} {t.of} {photos.length})
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            {t.prev}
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
