'use client'

import React, { useEffect, useRef } from 'react'
import type { Photo } from '@/types'

/** One photo enlarged in a <dialog>, with buttons, arrow keys and Escape. `at` is null while closed. */
export function Lightbox({ photos, at, setAt }: { photos: Photo[]; at: number | null; setAt: (n: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
  }, [open])
  const move = (d: number) => setAt(((at ?? 0) + d + photos.length) % photos.length)
  const current = open ? photos[at] : undefined

  return (
    <dialog
      aria-label="Fotografie mărită"
      className="lightbox"
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      onClose={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
      ref={dialog}
    >
      {current && (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={current.image.alt} height={current.image.height} key={current.image.id} src={current.image.url} width={current.image.width} />
          <figcaption aria-live="polite">
            {current.caption}{' '}
            <span className="muted">
              ({at! + 1} din {photos.length})
            </span>
          </figcaption>
        </figure>
      )}
      <div className="lightbox-bar">
        {photos.length > 1 && (
          <>
            <button className="btn btn-line" onClick={() => move(-1)} type="button">Înapoi</button>
            <button className="btn btn-line" onClick={() => move(1)} type="button">Înainte</button>
          </>
        )}
        <button className="btn" onClick={() => dialog.current?.close()} type="button">Închide</button>
      </div>
    </dialog>
  )
}
