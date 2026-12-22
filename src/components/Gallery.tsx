'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'
import { joined } from './Md'

const large = ({ image }: Photo) => {
  const { url, width, height } = image.full ?? image
  return { src: url, width, height }
}

/** Captioned photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ photos, numbered }: { photos: Photo[]; numbered?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!
  const List = numbered ? 'ol' : 'ul'

  return (
    <>
      <List className="gallery">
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
            {(numbered || p.caption) && (
              <p>
                {numbered && <strong>{n + 1}. </strong>}
                {joined(p.caption ?? '')}
              </p>
            )}
          </li>
        ))}
      </List>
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
            <img alt={current.image.alt} key={current.image.id} {...large(current)} />
            <figcaption aria-live="polite">
              {current.caption ?? current.image.alt} <span className="muted">({at! + 1} din {photos.length})</span>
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
