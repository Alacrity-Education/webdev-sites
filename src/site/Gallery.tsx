'use client'
import React, { useRef, useState } from 'react'
import type { Img } from './types'

/** Photo grid. A photo opens larger in a dialog; arrows move, Escape closes. Without JavaScript it opens the file. */
export function Gallery({ images, credit }: { images: Img[]; credit?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(0)
  const go = (step: number) => setAt((i) => (i + step + images.length) % images.length)
  const current = images[at]!
  return (
    <>
      <ul className="gallery" data-count={images.length}>
        {images.map((m, i) => (
          <li key={m.id}>
            <a
              href={m.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || !dialog.current?.showModal) return
                e.preventDefault()
                setAt(i)
                dialog.current.showModal()
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
      {credit && <p className="credit">{credit}</p>}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Fotografie mărită"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.url} alt={current.alt} width={current.width} height={current.height} loading="lazy" />
          <figcaption aria-live="polite">
            {at + 1} din {images.length}
          </figcaption>
        </figure>
        <div className="lightbox-tools">
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => go(-1)}>
                Înapoi
              </button>
              <button type="button" onClick={() => go(1)}>
                Înainte
              </button>
            </>
          )}
          <button type="button" onClick={() => dialog.current?.close()}>
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
