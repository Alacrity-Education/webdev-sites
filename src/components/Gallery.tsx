'use client'

import React, { useRef, useState } from 'react'
import type { Lang, Photo } from '@/types'
import { STRINGS } from '@/utilities/strings'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, lang }: { photos: Photo[]; lang: Lang }) {
  const s = STRINGS[lang].gallery
  const alt = (p: Photo) => (lang === 'en' ? p.image.altEn : p.image.alt)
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
              <span className="sr">{s.enlarge}: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={alt(p)} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} style={p.focus ? { objectPosition: p.focus } : undefined} width={p.image.width} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={s.dialog}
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
              {at! + 1} {s.of} {photos.length}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">{s.back}</button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">{s.next}</button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">{s.close}</button>
        </div>
      </dialog>
    </>
  )
}
