'use client'

import React, { useRef, useState } from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** Photos that open enlarged in a <dialog>, with buttons, arrow keys and Escape. */
export function Gallery({ title, id, photos }: { title: string; id?: string; photos: Media[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <section className="band" id={id}>
      <div className="wrap stack">
        <h2>{title}</h2>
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
                <span className="sr">Măriți fotografia: </span>
                <Picture media={p} sizes="(min-width: 60rem) 23rem, 50vw" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        aria-label="Fotografie mărită"
        className="lightbox"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        ref={dialog}
      >
        {current && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={current.alt} height={current.height} key={current.id} src={current.url} width={current.width} />
        )}
        <div className="lightbox-bar">
          <p aria-live="polite">
            <span className="sr">Fotografia </span>
            {(at ?? 0) + 1} din {photos.length}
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
