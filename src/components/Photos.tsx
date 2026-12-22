'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { areaOf, Picture } from './Picture'

/** Pictures in rows of equal height, none of them cut. Each opens large in a dialog, with previous
 * and next. Without JavaScript a picture is a plain link to its file. */
export const Photos: React.FC<{ images: Media[] }> = ({ images }) => {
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
        {images.map((p, i) => {
          const a = areaOf(p)
          return (
            <li key={p.id} style={{ '--r': +(a.w / a.h).toFixed(4) } as React.CSSProperties}>
              <a
                href={p.url}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setAt(i)
                }}
              >
                <Picture media={p} sizes="(min-width: 48rem) 32rem, 100vw" />
                <span className="sr">, vedeți imaginea mare</span>
              </a>
            </li>
          )
        })}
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
                {m.alt}
                <span className="viewer-count">
                  {at! + 1} din {images.length}
                </span>
              </p>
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
