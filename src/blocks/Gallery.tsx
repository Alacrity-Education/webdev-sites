'use client'
import React, { useRef, useState } from 'react'
import { type Lang, T } from '@/i18n'
import type { Media } from '@/types'

const text = (m: Media, lang: Lang) => (lang === 'en' ? (m.altEn ?? m.alt) : m.alt)

/** Photos with captions; a click opens the photo at full size, with arrows to the others. */
export const Gallery: React.FC<{ photos: Media[]; lang: Lang }> = ({ photos, lang }) => {
  const t = T[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const go = (step: number) => setAt((i) => (i === null ? i : (i + step + photos.length) % photos.length))
  const open = at === null ? null : photos[at]!
  return (
    <>
      <ul className="gallery">
        {photos.map((m, i) => (
          <li key={m.id}>
            <button
              onClick={() => {
                setAt(i)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" decoding="async" height={m.height} loading={i < 3 ? 'eager' : 'lazy'} src={m.url} width={m.width} />
              </span>
              <span className="caption">{text(m, lang)}</span>
              <span className="sr">. {t.photoOpen}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={open ? text(open, lang) : undefined}
        className="viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        ref={dialog}
      >
        {open && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={text(open, lang)} height={open.height} src={open.url} width={open.width} />
            <figcaption aria-live="polite">
              {text(open, lang)} <span>{`${at! + 1}/${photos.length}`}</span>
            </figcaption>
          </figure>
        )}
        <div className="viewer-bar">
          <button aria-label={t.prev} onClick={() => go(-1)} type="button">
            ←
          </button>
          <button aria-label={t.next} onClick={() => go(1)} type="button">
            →
          </button>
          <button onClick={() => dialog.current?.close()} type="button">
            {t.close}
          </button>
        </div>
      </dialog>
    </>
  )
}
