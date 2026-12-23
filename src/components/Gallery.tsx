'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'
import { joined } from './Md'

/** Rows keep one height, at most 15% over the size of their smallest photo. */
const cap = (row: Photo[]) => Math.round(Math.min(...row.map((p) => p.image.height)) * 1.15)

/** Works on the dark wall, in rows of equal height and never cropped: the shape of a window is part of the work.
 *  Each photo opens enlarged in a <dialog>, with buttons, arrow keys and Escape. On a phone the rows wrap. */
export function Gallery({ rows }: { rows: Photo[][] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const photos = rows.flat()
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <div className="rows">
        {rows.map((row, r) => (
          <ul key={r}>
            {row.map((p) => (
              <li key={p.image.id} style={{ '--r': p.image.width / p.image.height, '--cap': cap(row) } as React.CSSProperties}>
                <button
                  onClick={() => {
                    setAt(photos.indexOf(p))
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
        ))}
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
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={current.image.alt}
              height={current.image.height}
              key={current.image.id}
              src={current.image.url}
              style={{ aspectRatio: `${current.image.width} / ${current.image.height}` }}
              width={current.image.width}
            />
            <figcaption aria-live="polite">
              {current.caption} ({at! + 1} din {photos.length})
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
