'use client'

import React, { useEffect, useRef, useState } from 'react'

export type Slide = { url: string; alt: string; caption: string; width: number; height: number }

/** Enlarged pictures in a <dialog>, with buttons, arrow keys and Escape. */
export function Lightbox({ slides, start, onClose }: { slides: Slide[]; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(start)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  const move = (d: number) => setAt((n) => (n + d + slides.length) % slides.length)
  const s = slides[at]!
  return (
    <dialog
      aria-label="Imagine mărită"
      className="lightbox"
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      onClose={onClose}
      onKeyDown={(e) => {
        if (slides.length < 2) return
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
      ref={dialog}
    >
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={s.alt} height={s.height} key={s.url} src={s.url} width={s.width} />
        <figcaption aria-live="polite">
          {s.caption}
          {slides.length > 1 && <span className="muted"> ({at + 1} din {slides.length})</span>}
        </figcaption>
      </figure>
      <div className="lightbox-bar">
        {slides.length > 1 && (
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
