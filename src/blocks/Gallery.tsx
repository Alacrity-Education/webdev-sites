'use client'

import React, { useRef, useState } from 'react'
import { joined } from '@/components/Md'
import type { Media } from '@/types'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ title, id, text, tone, photos }: { title?: string; id?: string; text?: string; tone?: 'pale'; photos: { image: Media; caption: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className="wrap stack">
        {title && (
          <div className="section-head">
            <h2>{joined(title)}</h2>
            {text && <p>{joined(text)}</p>}
          </div>
        )}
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
                <span className="sr">Măriți fotografia: </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
              </button>
              <p>{joined(p.caption)}</p>
            </li>
          ))}
        </ul>
      </div>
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
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={current.image.alt} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
        )}
        <div className="lightbox-bar">
          <p aria-live="polite">
            {current?.caption} ({(at ?? 0) + 1} din {photos.length})
          </p>
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            Înapoi
          </button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">
            Înainte
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închide
          </button>
        </div>
      </dialog>
    </section>
  )
}
