'use client'
import React, { useRef, useState } from 'react'
import type { Locale, Media } from '@/types'

const S = {
  ro: { open: 'Măriți fotografia: ', dialog: 'Fotografie mărită', prev: 'Înapoi', next: 'Înainte', close: 'Închide', of: 'din' },
  hu: { open: 'Kép nagyítása: ', dialog: 'Nagyított kép', prev: 'Előző', next: 'Következő', close: 'Bezárás', of: '/' },
}

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, locale }: { photos: Media[]; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!
  const s = S[locale]

  return (
    <>
      <ul className="gallery">
        {photos.map((p, n) => (
          <li key={p.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">{s.open}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt[locale]} decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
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
            <img alt={current.alt[locale]} height={current.height} key={current.id} src={current.url} width={current.width} />
            <figcaption aria-live="polite">
              {at! + 1} {s.of} {photos.length}
            </figcaption>
          </figure>
        )}
        <div className="actions">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            {s.prev}
          </button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">
            {s.next}
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            {s.close}
          </button>
        </div>
      </dialog>
    </>
  )
}
