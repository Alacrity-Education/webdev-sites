'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'

/** A grid of photos. Each opens large, with previous and next; arrow keys and Escape work too. */
export const Photos: React.FC<{ images: Media[] }> = ({ images }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const shown = at === null ? null : images[at]!
  const step = (n: number) => setAt((v) => ((v ?? 0) + n + images.length) % images.length)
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt} decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
              <span className="sr">, vedeți fotografia mare</span>
            </a>
          </li>
        ))}
      </ul>
      {shown && (
        <dialog
          aria-label={shown.alt}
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
            <img alt={shown.alt} height={shown.height} key={shown.url} src={shown.url} width={shown.width} />
            <p aria-live="polite">
              {shown.alt}{' '}
              <span className="viewer-count">
                {at! + 1} din {images.length}
              </span>
            </p>
            <div className="viewer-buttons">
              <button onClick={() => step(-1)} type="button">
                Înapoi
              </button>
              <button onClick={() => step(1)} type="button">
                Înainte
              </button>
              <button onClick={() => dialog.current?.close()} type="button">
                Închide
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
