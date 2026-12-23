'use client'
import { useEffect, useRef, useState } from 'react'

import { T, type Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'
import { Photo } from './Photo'

/** A grid of photos that open in a viewer; without JavaScript each is a plain link. */
export const Photos = ({ images, lang }: { images: Media[]; lang: Lang }) => {
  const t = T[lang]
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
          <li key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Photo lang={lang} media={p} sizes="(min-width: 900px) 400px, 50vw" />
              <span className="sr">, {t.enlarge}</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          ref={dialog}
          aria-label={m.alt[lang]}
          className="viewer"
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onClose={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img key={m.id} src={m.url} alt={m.alt[lang]} width={m.width} height={m.height} />
          <div className="viewer-bar">
            <p aria-live="polite">{m.alt[lang]} <span>{at! + 1}/{images.length}</span></p>
            <div>
              {images.length > 1 && <button type="button" className="button" onClick={() => step(-1)}>{t.prev}</button>}
              {images.length > 1 && <button type="button" className="button" onClick={() => step(1)}>{t.next}</button>}
              <button type="button" className="button" onClick={() => dialog.current?.close()}>{t.close}</button>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
