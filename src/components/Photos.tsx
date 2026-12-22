'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

/** A grid of photos; upright ones take two rows. Each opens large in a dialog, with previous, next and
 * an e-mail link that names the photo. Without JavaScript a photo is a plain link. */
export const Photos: React.FC<{ images: Media[]; email: string }> = ({ images, email }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!

  return (
    <div className="photos-box">
      <ul className="photos">
        {images.map((p, i) => (
          <li data-tall={p.height > p.width || undefined} key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Picture media={p} sizes={`(min-width: 76rem) ${images.length === 6 ? 26 : 19}rem, (min-width: 44rem) ${images.length === 4 ? 50 : 33}vw, 50vw`} />
              <span className="sr">, vedeți fotografia mare</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={m.alt}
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
            <img alt={m.alt} height={m.height} key={m.id} src={m.url} width={m.width} />
            <div className="viewer-bar">
              <p aria-live="polite">
                <strong>{m.alt}</strong>
                <span className="viewer-count">
                  {at! + 1} din {images.length}
                </span>
              </p>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent('Întrebare despre un model')}&body=${encodeURIComponent(`Mă interesează modelul din această fotografie: ${m.url}`)}`}
              >
                Întrebați despre acest model
              </a>
              <div className="viewer-buttons">
                {images.length > 1 && (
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
            </div>
          </div>
        </dialog>
      )}
    </div>
  )
}
