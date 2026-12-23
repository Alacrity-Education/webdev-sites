'use client'
import React, { useEffect, useRef, useState } from 'react'
import { UI } from '@/i18n'
import type { Lang, Media } from '@/types'
import { altOf, Picture } from './ui'

/** A grid of photos. Each opens in a dialog with previous and next; without JavaScript it is a plain link. */
export const Photos: React.FC<{ images: Media[]; lang: Lang }> = ({ images, lang }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  const t = UI[lang]
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!

  return (
    <>
      <ul className="photos">
        {images.map((p, i) => (
          <li key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Picture lang={lang} media={p} sizes="(min-width: 52rem) 24rem, 50vw" />
              <span className="sr"> ({t.photo})</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={altOf(m, lang)}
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
            <span
              className="picture viewer-photo"
              style={{ aspectRatio: `${m.width} / ${m.height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={altOf(m, lang)} height={m.height} key={m.id} src={m.url} width={m.width} />
            </span>
            <div className="viewer-bar">
              <p aria-live="polite">
                {altOf(m, lang)}{' '}
                <span className="viewer-count">
                  {at! + 1} {t.of} {images.length}
                </span>
              </p>
              {images.length > 1 && (
                <>
                  <button onClick={() => step(-1)} type="button">
                    {t.prev}
                  </button>
                  <button onClick={() => step(1)} type="button">
                    {t.next}
                  </button>
                </>
              )}
              <button onClick={() => dialog.current?.close()} type="button">
                {t.close}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
