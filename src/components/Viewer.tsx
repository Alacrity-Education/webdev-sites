'use client'
import React, { useEffect, useRef } from 'react'

export type Slide = { url: string; width: number; height: number; alt: string; title: string }

/** One picture at full size, with previous and next. Arrow keys and Escape work too. */
export const Viewer: React.FC<{ slides: Slide[]; at: number | null; setAt: (n: number | null) => void }> = ({
  slides,
  at,
  setAt,
}) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  if (at === null) return null
  const s = slides[at]!
  const step = (n: number) => setAt((at + n + slides.length) % slides.length)
  return (
    <dialog
      aria-label={s.title}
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
        <img alt={s.alt} height={s.height} key={s.url} src={s.url} width={s.width} />
        <div className="viewer-bar">
          <p aria-live="polite">
            <strong>{s.title}</strong>{' '}
            {slides.length > 1 && (
              <span className="viewer-count">
                {at + 1} din {slides.length}
              </span>
            )}
          </p>
          <div className="viewer-buttons">
            {slides.length > 1 && (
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
  )
}

/** Opens the viewer on a plain click; the link itself still opens the picture without JavaScript. */
export const plainClick = (e: React.MouseEvent, run: () => void) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  run()
}
