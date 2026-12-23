'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

const upright = (m: Media) => m.height > m.width * 1.15

/** Upright photos take two rows only where the desktop grid (3 or 4 columns, see .photos) still ends without a gap. */
const twoRows = (images: Media[]) => {
  const n = images.length
  const tall = images.filter(upright).length
  return tall === n || (n + tall) % ([3, 5, 6].includes(n) ? 3 : 4) === 0
}

/** A grid of photos. Each opens large in a dialog, with previous, next and
 * an e-mail link that names the photo. Without JavaScript a photo is a plain link. */
export const Photos: React.FC<{ images: Media[]; email: string }> = ({ images, email }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const rows = twoRows(images)
  const m = at === null ? null : images[at]!

  return (
    <div className="photos-box">
      <ul className="photos">
        {images.map((p, i) => (
          <li data-tall={(rows && upright(p)) || undefined} key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Picture media={p} />
              <span className="sr">, vedeți fotografia mare</span>
            </a>
          </li>
        ))}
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
                <strong>{m.alt}</strong>
                <span className="viewer-count">
                  {at! + 1} din {images.length}
                </span>
              </p>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent('Întrebare despre o fotografie')}&body=${encodeURIComponent(`Mă interesează ce apare în această fotografie: ${m.url}`)}`}
              >
                Întrebați despre această fotografie
              </a>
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
    </div>
  )
}
