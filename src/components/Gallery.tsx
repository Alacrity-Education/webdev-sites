'use client'

import React, { useRef, useState } from 'react'
import { joined } from './Md'
import type { Photo } from '@/types'

/** Captioned photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape.
 *  Without JavaScript each one is a plain link to the photo. */
export function Gallery({ photos, crop }: { photos: Photo[]; crop?: 'door' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <ul className={crop ? `gallery crop-${crop}` : 'gallery'}>
        {photos.map((p, n) => (
          <li data-wide={p.image.width / p.image.height > 1.4 && !crop ? '' : undefined} key={p.image.id} style={{ '--r': p.image.width / p.image.height, '--w': `${p.image.width}px` } as React.CSSProperties}>
            <a
              href={p.image.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(n)
                dialog.current?.showModal()
              }}
            >
              <span className="sr">Măriți fotografia: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </a>
            {p.caption && <p>{joined(p.caption)}</p>}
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
              {joined(current.caption || current.image.alt)}{' '}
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
          <button className="btn btn-line" onClick={() => dialog.current?.close()} type="button">
            Închideți
          </button>
        </div>
      </dialog>
    </>
  )
}
