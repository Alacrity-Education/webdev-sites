'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { Photo, Picture, ratioOf } from './Picture'

const MAIL = 'office@alexinternational.ro'

/** Each photo opens large, with previous and next. Without JavaScript the link opens the picture itself. */
export const Photos: React.FC<{ images: Media[]; row?: boolean }> = ({ images, row }) => {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className={row ? 'photos photos-row' : 'photos'}>
        {images.map((p, i) => (
          <li key={p.id} style={{ '--r': ratioOf(p) } as React.CSSProperties}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Picture media={p} />
              <span className="sr">, open large photo</span>
            </a>
          </li>
        ))}
      </ul>
      {at !== null && <Viewer at={at} images={images} setAt={setAt} />}
    </>
  )
}

const Viewer: React.FC<{ images: Media[]; at: number; setAt: (n: number | null) => void }> = ({ images, at, setAt }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
    next.current?.focus()
  }, [])
  const p = images[at]!
  const step = (n: number) => setAt((at + n + images.length) % images.length)
  return (
    <dialog
      aria-label="Photo"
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
        <Photo key={p.url} media={{ ...p, alt: '' }} />
        <div className="viewer-bar">
          <p aria-live="polite">
            <strong>{p.alt}</strong>{' '}
            <span className="viewer-count">
              {at + 1} of {images.length}
            </span>
          </p>
          <a href={`mailto:${MAIL}?subject=${encodeURIComponent(`Question about a style: ${p.alt}`)}`}>Ask about this style</a>
          <div className="viewer-buttons">
            <button className="btn btn-line" onClick={() => step(-1)} type="button">
              Previous
            </button>
            <button className="btn btn-line" onClick={() => step(1)} ref={next} type="button">
              Next
            </button>
            <button className="btn" onClick={() => dialog.current?.close()} type="button">
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
