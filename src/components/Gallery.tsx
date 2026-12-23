'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { areaOf, Picture } from './Picture'

/**
 * Pictures with a caption. Each opens whole and at full size in a dialog, with previous and next.
 * Without JavaScript they are plain links to the picture file.
 * `rows`: rows of equal height. `single`: one picture as wide as its column.
 */
export const Gallery: React.FC<{ items: Media[]; layout?: 'rows' | 'single'; eager?: boolean }> = ({
  items,
  layout = 'rows',
  eager,
}) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + items.length) % items.length))
  const cur = at === null ? null : items[at]!

  return (
    <>
      <ul className={`gallery gallery-${layout}`}>
        {items.map((m, i) => {
          const a = areaOf(m)
          return (
            <li
              key={m.id}
              style={{ '--r': +(a.w / a.h).toFixed(4), '--w': `${a.w}px` } as React.CSSProperties}
            >
              <a
                href={m.url}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setAt(i)
                }}
              >
                <Picture eager={eager} media={m} />
                {m.title && <span className="cap">{m.title}</span>}
                <span className="sr"> (mărește imaginea)</span>
              </a>
            </li>
          )
        })}
      </ul>
      {cur && (
        <dialog
          aria-label={cur.title ?? cur.alt}
          className="viewer"
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onClose={() => setAt(null)}
          onKeyDown={(e) => {
            if (items.length < 2) return
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
          ref={dialog}
        >
          <div className="viewer-box">
            <div className="viewer-bar">
              <p aria-live="polite">
                {cur.title ?? cur.alt}
                {items.length > 1 && (
                  <span className="viewer-count">
                    {at! + 1} din {items.length}
                  </span>
                )}
              </p>
              <div className="viewer-buttons">
                {items.length > 1 && (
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
            <div className="viewer-picture">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={cur.alt}
                className={cur.height > 1.2 * cur.width ? 'tall' : undefined}
                height={cur.height}
                key={cur.id}
                src={cur.url}
                width={cur.width}
              />
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
