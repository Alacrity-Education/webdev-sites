'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { T, type Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'
import { Photo } from './Photo'

/**
 * Photos in rows of equal height, uncropped, or stone samples as squares. Each opens in a viewer;
 * without JavaScript it is a plain link.
 */
export const Photos = ({ images, lang, swatches }: { images: Media[]; lang: Lang; swatches?: boolean }) => {
  const t = T[lang]
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!
  const text = m && (m.caption ?? m.alt)[lang]

  return (
    <>
      <ul className={swatches ? 'swatches' : 'photos'}>
        {images.map((p, i) => (
          <li key={p.id} style={swatches ? undefined : ({ '--r': (p.width / p.height).toFixed(3) } as CSSProperties)}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Photo lang={lang} media={p} small />
              {p.caption && <span className="caption">{p.caption[lang]}</span>}
              <span className="sr">{p.caption ? `, ${t.enlarge}` : ` ${t.enlarge[0]!.toUpperCase()}${t.enlarge.slice(1)}`}</span>
            </a>
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          ref={dialog}
          aria-label={text!}
          className={swatches ? 'viewer narrow' : 'viewer'}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onClose={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
        >
          <div className="viewer-box">
            {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
            <img key={m.id} src={m.url} alt={m.alt[lang]} width={m.width} height={m.height} />
            <div className="viewer-bar">
              <p aria-live="polite">{text} <span>{at! + 1} {t.of} {images.length}</span></p>
              <div>
                <button type="button" className="button" onClick={() => step(-1)}>{t.prev}</button>
                <button type="button" className="button" onClick={() => step(1)}>{t.next}</button>
                <button type="button" className="button" onClick={() => dialog.current?.close()}>{t.close}</button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
