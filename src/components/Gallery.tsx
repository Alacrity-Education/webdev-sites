'use client'

import React, { useRef, useState } from 'react'

export type Shot = { src: string; alt: string; width: number; height: number }
type Strings = { enlarge: string; enlarged: string; prev: string; next: string; of: string; close: string }

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, strings: t, wide }: { photos: Shot[]; strings: Strings; wide?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={wide ? 'panoramas' : 'gallery'}>
        {photos.map((p, n) => (
          <li key={p.src}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">{t.enlarge} </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt} decoding="async" height={p.height} loading="lazy" src={p.src} width={p.width} />
            </button>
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
            <img alt={current.alt} height={current.height} key={current.src} src={current.src} width={current.width} />
            <figcaption aria-live="polite">
              {current.alt} <span className="muted">({at! + 1} {t.of} {photos.length})</span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">{t.prev}</button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">{t.next}</button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">{t.close}</button>
        </div>
      </dialog>
    </>
  )
}
