'use client'

import React, { useRef, useState } from 'react'
import type { Img } from './types'

/** Miniaturi care se deschid într-un <dialog>; săgețile și Escape funcționează din tastatură. */
export const Gallery: React.FC<{ images: Img[] }> = ({ images }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const move = (d: number) => setI((n) => (n + d + images.length) % images.length)
  const current = images[i]!

  return (
    <>
      <ul className="gallery" data-count={images.length}>
        {images.map((m, n) => (
          <li key={m.id}>
            <button
              type="button"
              aria-label={`Mărește imaginea: ${m.alt}`}
              onClick={() => {
                setI(n)
                dialog.current?.showModal()
              }}
            >
              <img src={m.url ?? ''} alt="" width={m.width ?? undefined} height={m.height ?? undefined} loading="lazy" />
            </button>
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
          <img src={current.url ?? ''} alt={current.alt ?? ''} />
          <figcaption aria-live="polite">
            {current.alt} ({i + 1} din {images.length})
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
