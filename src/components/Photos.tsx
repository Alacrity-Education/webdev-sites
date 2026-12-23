'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Shot } from '@/types'
import { Picture } from './Picture'

export type ViewerText = { enlarge: string; fullSize: string; previous: string; next: string; closeViewer: string; of: string }

/** Photos that open full size in a dialog with previous and next. Without JavaScript each is a link to the file. */
export const Photos: React.FC<{ images: Shot[]; t: ViewerText; className?: string }> = ({ images, t, className = 'photos' }) => {
  const viewer = useViewer(images, t)
  return (
    <>
      <ul className={className}>
        {images.map((p, i) => (
          <li key={p.id}>
            <a href={p.url} onClick={viewer.open(i)}>
              <Picture media={p} />
              <span className="sr">, {t.enlarge}</span>
            </a>
          </li>
        ))}
      </ul>
      {viewer.dialog}
    </>
  )
}

export function useViewer(images: Shot[], t: ViewerText) {
  const [at, setAt] = useState<number | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  const shown = at !== null
  useEffect(() => {
    if (shown) ref.current?.showModal()
  }, [shown])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!
  const open = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setAt(i)
  }
  const many = images.length > 1
  const dialog = m && (
    <dialog
      aria-label={m.alt}
      className="viewer"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onClose={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      ref={ref}
    >
      <div className="viewer-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={m.alt} height={m.height} key={m.id} src={m.url} width={m.width} />
        <div className="viewer-bar">
          <p aria-live="polite">
            {m.alt}{' '}
            {many && (
              <span className="viewer-count">
                {at! + 1} {t.of} {images.length}
              </span>
            )}
          </p>
          <div className="viewer-buttons">
            {many && (
              <>
                <button className="btn btn-line" onClick={() => step(-1)} type="button">
                  {t.previous}
                </button>
                <button className="btn btn-line" onClick={() => step(1)} type="button">
                  {t.next}
                </button>
              </>
            )}
            <button className="btn" onClick={() => ref.current?.close()} type="button">
              {t.closeViewer}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
  return { open, dialog }
}
