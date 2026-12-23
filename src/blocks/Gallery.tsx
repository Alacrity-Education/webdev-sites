'use client'

import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ items }: { items: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + items.length) % items.length)
  const current = at === null ? null : items[at]!

  return (
    <section className="band">
      <ul className="wrap gallery">
        {items.map((p, n) => (
          <li key={p.image.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">Măriți fotografia: </span>
              <span className="frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={p.image.alt} decoding="async" height={p.image.height} loading={n < 3 ? 'eager' : 'lazy'} src={p.image.url} style={p.image.height > p.image.width ? { objectPosition: '50% 22%' } : undefined} width={p.image.width} />
              </span>
              {p.caption && <span className="caption">{p.caption}</span>}
            </button>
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
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={current.image.alt} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
        )}
        <div className="lightbox-bar">
          <p aria-live="polite">
            <span className="sr">Fotografia </span>
            {(at ?? 0) + 1} din {items.length}
            {current?.caption && `: ${current.caption}`}
          </p>
          {items.length > 1 && (
            <>
              <button className="btn btn-line" onClick={() => move(-1)} type="button">
                Înapoi
              </button>
              <button className="btn btn-line" onClick={() => move(1)} type="button">
                Înainte
              </button>
            </>
          )}
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închide
          </button>
        </div>
      </dialog>
    </section>
  )
}
