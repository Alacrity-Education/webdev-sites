'use client'
import React, { useRef, useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

/** The photos of one work: the first large, the others small. A click opens them in a dialog, one at a time, at their full size. */
export const Viewer: React.FC<{ name: string; photos: Media[] }> = ({ name, photos }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const show = (i: number) => {
    setAt(i)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  const step = (d: number) => setAt((i) => ((i ?? 0) + d + photos.length) % photos.length)
  const photo = at === null ? undefined : photos[at]
  return (
    <div className="viewer">
      <ul>
        {photos.map((p, i) => (
          <li key={p.id}>
            <button aria-haspopup="dialog" onClick={() => show(i)} type="button">
              <Picture media={p} />
              <span className="sr"> (măriți fotografia)</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={`Fotografii: ${name}`}
        className="zoom"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        ref={dialog}
      >
        {photo && (
          <div className="zoom-in">
            <Picture eager media={photo} />
            <p aria-live="polite">{photo.alt}</p>
            <p className="zoom-bar">
              <button aria-label="Fotografia anterioară" onClick={() => step(-1)} type="button">
                ←
              </button>
              <span>
                {at! + 1} din {photos.length}
              </span>
              <button aria-label="Fotografia următoare" onClick={() => step(1)} type="button">
                →
              </button>
              <button className="zoom-close" onClick={() => dialog.current?.close()} type="button">
                Închide
              </button>
            </p>
          </div>
        )}
      </dialog>
    </div>
  )
}
