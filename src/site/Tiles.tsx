'use client'

import React, { useRef, useState } from 'react'

import { captionOf, imgProps, sized } from './Photo'
import type { Img } from './types'

/** Miniaturi care se deschid mărite. Săgețile și Escape merg din tastatură. */
export const Tiles: React.FC<{ images: Img[]; kind?: 'works' | 'people' | 'photos' }> = ({
  images,
  kind = 'photos',
}) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const move = (d: number) => setI((n) => (n + d + images.length) % images.length)
  const current = images[i]!
  const sizes = kind === 'photos' ? '(min-width: 60rem) 33vw, 50vw' : '(min-width: 60rem) 25vw, 50vw'

  return (
    <>
      <ul className={`tiles tiles-${kind}`}>
        {images.map((m, n) => (
          <li key={m.id}>
            <button
              type="button"
              aria-label={`Mărește: ${m.title ?? m.alt}`}
              onClick={() => {
                setI(n)
                dialog.current?.showModal()
              }}
            >
              <img {...imgProps(m, sizes)} alt={m.alt} loading="lazy" />
            </button>
            {m.title && (
              <p>
                <strong>{m.title}</strong>
                {m.note && <span>{m.note}</span>}
              </p>
            )}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Imagine mărită"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        <figure>
          <img src={sized(current, 1200)} alt={current.alt} loading="lazy" />
          <figcaption aria-live="polite">
            {captionOf(current) || current.alt} <span>({i + 1} din {images.length})</span>
          </figcaption>
        </figure>
        <div className="lightbox-bar">
          <button type="button" className="btn btn-line" onClick={() => move(-1)}>
            Înapoi
          </button>
          <button type="button" className="btn btn-line" onClick={() => move(1)}>
            Înainte
          </button>
          <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
