'use client'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { areaOf, Picture } from './Picture'

export type WallItem = { media: Media; title?: string; note?: string; href?: string }

/**
 * Pictures in rows of equal height, none of them cut and none enlarged past its own size.
 * An item with `href` leads to its project; the others open large in a dialog, with previous and
 * next. Without JavaScript those are plain links to the picture file.
 */
export const Wall: React.FC<{ items: WallItem[]; size?: 'large' | 'small' | 'home' }> = ({
  items,
  size,
}) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = items.filter((i) => !i.href)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + shown.length) % shown.length))
  const cur = at === null ? null : shown[at]!

  return (
    <>
      <ul className={`wall${size ? ` wall-${size}` : ''}`}>
        {items.map((i) => {
          const a = areaOf(i.media)
          const caption = (i.title || i.note) && (
            <span className="cap">
              {i.title && <span className="cap-title">{i.title}</span>}
              {i.note && <span className="cap-note">{i.note}</span>}
            </span>
          )
          return (
            <li
              key={i.media.id}
              style={
                {
                  '--r': +(a.w / a.h).toFixed(4),
                  '--w': `${Math.max(a.w, 440)}px`,
                } as React.CSSProperties
              }
            >
              {i.href ? (
                <Link href={i.href}>
                  <Picture media={i.media} />
                  {caption}
                </Link>
              ) : (
                <a
                  href={i.media.url}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey) return
                    e.preventDefault()
                    setAt(shown.indexOf(i))
                  }}
                >
                  <Picture media={i.media} />
                  {caption}
                  <span className="sr">, view larger</span>
                </a>
              )}
            </li>
          )
        })}
      </ul>
      {cur && (
        <dialog
          aria-label={cur.media.alt}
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
            {cur.media.crop ? (
              <div
                className="viewer-crop"
                style={{ '--r': cur.media.crop.w / cur.media.crop.h } as React.CSSProperties}
              >
                <Picture eager media={cur.media} />
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={cur.media.alt}
                height={cur.media.height}
                key={cur.media.id}
                src={cur.media.url}
                width={cur.media.width}
              />
            )}
            <div className="viewer-bar">
              <p aria-live="polite">
                {cur.title ? `${cur.title}. ` : ''}
                {cur.media.alt}
                {shown.length > 1 && (
                  <span className="viewer-count">
                    {at! + 1} of {shown.length}
                  </span>
                )}
              </p>
              <div className="viewer-buttons">
                {shown.length > 1 && (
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
