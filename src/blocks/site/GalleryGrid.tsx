'use client'
import React, { useRef, useState } from 'react'

import type { Img } from '@/components/site/content'
import { Photo } from '@/components/site/ui'

export const GalleryGrid: React.FC<{ images: Img[]; name: string }> = ({ images, name }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const step = (n: number) =>
    setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const shown = at === null ? null : images[at]!
  return (
    <>
      <ul className="gallery">
        {images.map((image, i) => (
          <li key={image.id}>
            <button
              type="button"
              onClick={() => {
                setAt(i)
                dialog.current?.showModal()
              }}
            >
              <Photo
                image={image}
                sizes={
                  i === 0
                    ? '(min-width: 1240px) 1200px, 100vw'
                    : '(min-width: 1240px) 600px, (min-width: 640px) 50vw, 100vw'
                }
              />
              <span className="sr-only"> (mărește fotografia)</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`Fotografii: ${name}`}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {shown && (
          <figure>
            <Photo image={{ ...shown, focus: undefined }} eager sizes="960px" />
            <figcaption aria-live="polite">
              {shown.alt} ({at! + 1} din {images.length})
            </figcaption>
          </figure>
        )}
        <p className="lightbox__bar">
          <button type="button" className="button button--line" onClick={() => step(-1)}>
            Înapoi
          </button>
          <button type="button" className="button button--line" onClick={() => step(1)}>
            Înainte
          </button>
          <button type="button" className="button" onClick={() => dialog.current?.close()}>
            Închide
          </button>
        </p>
      </dialog>
    </>
  )
}
