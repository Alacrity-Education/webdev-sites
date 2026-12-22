'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

/** A grid of photos. With `email`, the dialog offers to ask about the model.
 * Each opens full size in a dialog with previous and next; without JavaScript it is a plain link. */
export const Photos: React.FC<{ images: Media[]; email?: string }> = ({ images, email }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!

  return (
    <>
      <ul className="photos">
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
              <span className="photo-frame">
                <Picture media={p} />
              </span>
              {p.caption && <span className="photo-caption">{p.caption}</span>}
              <span className="sr">{p.caption && ', '}vedeți fotografia mare</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={m.caption ?? m.alt}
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
                <strong>{m.caption ?? m.alt}</strong>
                <span className="viewer-count">
                  {at! + 1} din {images.length}
                </span>
              </p>
              {email && m.caption && (
                <a href={`mailto:${email}?subject=${encodeURIComponent(`Întrebare despre ${m.caption}`)}`}>Întrebați despre acest model</a>
              )}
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
    </>
  )
}
