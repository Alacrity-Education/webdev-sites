'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { GalleryPhoto } from './types'

/** Small photos in a grid; choosing one opens the large copy in a dialog. */
export const GalleryGrid: React.FC<{ photos: GalleryPhoto[]; title: string; tall?: boolean }> = ({
  photos,
  title,
  tall,
}) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const step = (d: number) => setAt((i) => (i === null ? i : (i + d + photos.length) % photos.length))

  useEffect(() => {
    const el = dialog.current
    if (at !== null && el && !el.open) el.showModal()
  }, [at])

  const shown = at === null ? null : photos[at]!
  return (
    <>
      <ul className={`gallery${tall ? ' gallery-tall' : ''}`}>
        {photos.map((p, i) => (
          <li key={p.url}>
            <button aria-label={`Mărește: ${p.alt}`} onClick={() => setAt(i)} type="button">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={p.alt}
                decoding="async"
                height={p.height}
                loading="lazy"
                src={p.url}
                style={p.focus ? { objectPosition: p.focus } : undefined}
                width={p.width}
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={`Fotografii: ${title}`}
        className="lightbox"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        ref={dialog}
      >
        {shown && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={shown.alt} key={shown.large} src={shown.large} />
            <figcaption aria-live="polite">
              {shown.alt}{' '}
              <span>
                {at! + 1} din {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-buttons">
          {photos.length > 1 && (
            <>
              <button onClick={() => step(-1)} type="button">
                Înapoi
              </button>
              <button onClick={() => step(1)} type="button">
                Înainte
              </button>
            </>
          )}
          <button onClick={() => dialog.current?.close()} type="button">
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
