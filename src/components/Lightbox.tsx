'use client'
import React, { useEffect, useRef, useState } from 'react'

export type Slide = { src: string; width: number; height: number; caption: string }

/**
 * Photos enlarged in a <dialog>, with buttons, arrow keys and Escape. Open while `at` is a number.
 * The buttons say "Precedenta" and "Următoarea": "Înainte" here means the state before the work.
 */
export const Lightbox: React.FC<{ slides: Slide[]; at: number | null; onClose: () => void }> = ({ slides, at, onClose }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [now, setNow] = useState(at ?? 0)
  const [asked, setAsked] = useState(at)
  // Set while drawing, so that no other photo is shown or requested first.
  if (at !== asked) {
    setAsked(at)
    if (at !== null) setNow(at)
  }
  useEffect(() => {
    if (at !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [at])
  const move = (d: number) => setNow((n) => (n + d + slides.length) % slides.length)
  const s = slides[Math.min(now, slides.length - 1)]
  return (
    <dialog
      aria-label="Fotografie mărită"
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
      {at !== null && s && (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={s.caption} height={s.height} key={s.src} src={s.src} width={s.width} />
          <figcaption aria-live="polite">
            {s.caption} {slides.length > 1 && <span>({now + 1} din {slides.length})</span>}
          </figcaption>
        </figure>
      )}
      <p className="actions">
        {slides.length > 1 && (
          <>
            <button className="btn btn-line" onClick={() => move(-1)} type="button">Precedenta</button>
            <button className="btn btn-line" onClick={() => move(1)} type="button">Următoarea</button>
          </>
        )}
        <button className="btn" onClick={() => dialog.current?.close()} type="button">Închide</button>
      </p>
    </dialog>
  )
}
