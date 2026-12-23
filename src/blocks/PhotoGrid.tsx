'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Lang, Media } from '@/types'

const TEXT = {
  ro: { open: 'Deschide fotografia mare', of: 'din', back: 'Înapoi', next: 'Înainte', close: 'Închide' },
  en: { open: 'Open the large photo', of: 'of', back: 'Back', next: 'Next', close: 'Close' },
}

/** Photo grid with a full-size viewer. Without JavaScript the links open the photos themselves. */
export const PhotoGrid: React.FC<{ images: Media[]; wide?: boolean; lang: Lang }> = ({ images, wide, lang }) => {
  const t = TEXT[lang]
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const photo = open ? images[at]! : null
  const step = (n: number) => setAt((i) => (i! + n + images.length) % images.length)
  return (
    <>
      <ul className={wide ? 'photos photos-wide' : 'photos'}>
        {images.map((p, i) => (
          <li key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt} className={p.whole ? 'whole' : undefined} decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
              <span className="sr">. {t.open}</span>
              {p.caption && (
                <span aria-hidden="true" className="caption">
                  {p.caption}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
      {photo && (
        <dialog
          aria-label={photo.caption ?? photo.alt}
          className="viewer"
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onClose={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
          ref={dialog}
        >
          <div className="viewer-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={photo.alt} height={photo.height} key={photo.url} src={photo.url} width={photo.width} />
            <div className="viewer-bar">
              <p aria-live="polite">
                {photo.caption ?? photo.alt}{' '}
                <span className="viewer-count">
                  {at! + 1} {t.of} {images.length}
                </span>
              </p>
              <div className="viewer-buttons">
                {images.length > 1 && (
                  <>
                    <button onClick={() => step(-1)} type="button">
                      {t.back}
                    </button>
                    <button onClick={() => step(1)} type="button">
                      {t.next}
                    </button>
                  </>
                )}
                <button onClick={() => dialog.current?.close()} type="button">
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
