'use client'
import React, { useRef, useState } from 'react'

import { Photo } from '@/components/ui'
import type { Img, Lang } from '@/site/content'
import { strings } from '@/site/strings'

export const GalleryGrid: React.FC<{ images: Img[]; name: string; lang: Lang }> = ({ images, name, lang }) => {
  const s = strings[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const shown = at === null ? null : images[at]!
  return (
    <>
      <ul className={`gallery ${images.length % 4 === 0 ? 'gallery--fours' : images.length % 3 === 0 ? 'gallery--thirds' : ''}`}>
        {images.map((image, i) => (
          <li key={image.id}>
            <button
              type="button"
              onClick={() => {
                setAt(i)
                dialog.current?.showModal()
              }}
            >
              <Photo image={image} lang={lang} sizes="(min-width: 640px) 330px, 50vw" />
              <span className="sr-only"> ({s.zoom})</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={[s.photos, name].filter(Boolean).join(': ')}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {shown && (
          <figure>
            <Photo image={{ ...shown, focus: undefined }} lang={lang} eager sizes="960px" />
            <figcaption aria-live="polite">
              {lang === 'ro' ? shown.alt : shown.altEn} ({at! + 1} {s.of} {images.length})
            </figcaption>
          </figure>
        )}
        <p className="lightbox__bar">
          <button type="button" className="button button--line" onClick={() => step(-1)}>
            {s.prev}
          </button>
          <button type="button" className="button button--line" onClick={() => step(1)}>
            {s.next}
          </button>
          <button type="button" className="button" onClick={() => dialog.current?.close()}>
            {s.close}
          </button>
        </p>
      </dialog>
    </>
  )
}
