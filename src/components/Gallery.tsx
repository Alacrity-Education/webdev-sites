'use client'

import React, { useRef, useState } from 'react'
import { T } from '@/i18n'
import type { Lang, Media } from '@/types'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. Captions are the alt texts. */
export function Gallery({ photos, lang, cols = 3 }: { photos: Media[]; lang: Lang; cols?: 3 | 4 }) {
  const t = T[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const alt = (m: Media) => (lang === 'en' ? m.altEn : m.alt)
  const current = at === null ? null : photos[at]!
  // Double-width photos fill the last row on wide screens, whatever the number of photos.
  const rest = photos.length % cols
  const wide = (n: number) => (rest === cols - 1 ? n === 0 : cols === 3 && rest === 1 && photos.length > 3 ? n === 0 || n === 3 : false)

  return (
    <>
      <ul className="gallery" data-cols={photos.length < 3 ? photos.length : cols} data-odd={photos.length % 2 || undefined}>
        {photos.map((m, n) => (
          <li data-wide={(photos.length > 2 && wide(n)) || undefined} key={m.id}>
            <button
              aria-label={`${t.enlarge}: ${alt(m)}`}
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={alt(m)} decoding="async" height={m.height} loading="lazy" src={m.url} width={m.width} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={t.enlarged}
        className="lightbox"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (photos.length < 2) return
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        ref={dialog}
      >
        {current && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={alt(current)} height={current.height} key={current.id} src={current.url} width={current.width} />
            <figcaption aria-live="polite">
              {alt(current)}
              {photos.length > 1 && ` (${at! + 1} ${t.of} ${photos.length})`}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          {photos.length > 1 && (
            <>
              <button className="btn btn-line" onClick={() => move(-1)} type="button">
                {t.back}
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
