'use client'
import React, { useRef, useState } from 'react'
import type { Gallery, Media } from '@/types'
import { Picture } from './Picture'

/** The photo gallery. A photo opens larger over the page, with arrows and the keyboard's arrow keys. */
export const GalleryView: React.FC<Gallery> = ({ sections }) => {
  const all = sections.flatMap((s) => s.photos)
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const show = (m: Media) => {
    setAt(all.findIndex((x) => x.id === m.id))
    dialog.current?.showModal()
  }
  const step = (by: number) => setAt((i) => (i === null ? i : (i + by + all.length) % all.length))
  const now = at === null ? null : all[at]!
  return (
    <>
      {sections.map((s) => (
        <section className="gallery" key={s.title}>
          <h2>{s.title}</h2>
          <ul>
            {s.photos.map((m) => (
              <li key={m.id}>
                <button aria-label={`Măriți fotografia: ${m.alt}`} onClick={() => show(m)} type="button">
                  <Picture media={m} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <dialog
        aria-label="Fotografie mărită"
        className="viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        ref={dialog}
      >
        {now && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={now.alt} height={now.height} key={now.id} src={now.url} width={now.width} />
            <figcaption aria-live="polite">
              {now.alt}. Fotografia {at! + 1} din {all.length}
            </figcaption>
          </figure>
        )}
        <p>
          <button className="btn btn-line" onClick={() => step(-1)} type="button">
            Înapoi
          </button>
          <button className="btn btn-line" onClick={() => step(1)} type="button">
            Înainte
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închideți
          </button>
        </p>
      </dialog>
    </>
  )
}
