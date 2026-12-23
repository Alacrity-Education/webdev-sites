'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Photo } from '@/types'

/** Photos in even rows, uncropped. Each opens in a dialog with previous and next; without JavaScript it is a plain link. */
export const Photos: React.FC<{ images: Photo[]; title: string }> = ({ images, title }) => {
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
          <li key={p.url} style={{ '--r': (p.width / p.height).toFixed(4) } as React.CSSProperties}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.alt} decoding="async" height={p.height} loading={i < 2 ? 'eager' : 'lazy'} src={p.url} width={p.width} />
              <span className="sr">. Open the large photo</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={`Photos: ${title}`}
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
            {/* The text under the photo is its description, so the picture itself is silent. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={m.height} key={m.url} src={m.url} width={m.width} />
            <div className="viewer-bar">
              <p aria-live="polite">
                {m.alt}
                <span className="viewer-count">
                  {at! + 1} of {images.length}
                </span>
              </p>
              <div className="viewer-buttons">
                {images.length > 1 && (
                  <>
                    <button onClick={() => step(-1)} type="button">
                      Previous
                    </button>
                    <button onClick={() => step(1)} type="button">
                      Next
                    </button>
                  </>
                )}
                <button onClick={() => dialog.current?.close()} type="button">
                  Close
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
