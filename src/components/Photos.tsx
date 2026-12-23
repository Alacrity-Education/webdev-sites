'use client'
import { useEffect, useRef, useState } from 'react'

import { T, type Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'
import { Photo } from './Photo'

/** Romanian puts "de" after 20 and above: 8 fotografii, 24 de fotografii. */
const count = (lang: Lang, n: number) => (lang === 'ro' && (n % 100 === 0 || n % 100 > 19) ? `${n} de` : String(n))

/** A grid of photos that open in a viewer; without JavaScript each is a plain link. With `first`, a button shows the rest. */
export const Photos = ({ images, lang, first = images.length }: { images: Media[]; lang: Lang; first?: number }) => {
  const t = T[lang]
  const [at, setAt] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  // The button disappears, so the keyboard continues at the first new photo.
  useEffect(() => {
    if (all) grid.current?.querySelectorAll<HTMLElement>('a')[first]?.focus({ preventScroll: true })
  }, [all, first])
  const shown = all ? images : images.slice(0, first)
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!
  const alt = m && (m.alt[lang])

  return (
    <>
      <ul className="photos" ref={grid}>
        {shown.map((p, i) => (
          <li key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <Photo lang={lang} media={p} />
              <span className="sr">, {t.enlarge}</span>
            </a>
          </li>
        ))}
      </ul>
      {!all && first < images.length && (
        <p className="actions">
          <button type="button" className="button" onClick={() => setAll(true)}>{t.showAll.replace('{n}', count(lang, images.length))}</button>
        </p>
      )}
      {m && (
        <dialog
          ref={dialog}
          aria-label={alt!}
          className="viewer"
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onClose={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
        >
          <div className="viewer-box">
            {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
            <img key={m.id} src={m.url} alt={alt!} width={m.width} height={m.height} />
            <div className="viewer-bar">
              <p aria-live="polite">{alt} <span>{at! + 1} {t.of} {images.length}</span></p>
              <div>
                {images.length > 1 && <button type="button" className="button" onClick={() => step(-1)}>{t.prev}</button>}
                {images.length > 1 && <button type="button" className="button" onClick={() => step(1)}>{t.next}</button>}
                <button type="button" className="button" onClick={() => dialog.current?.close()}>{t.close}</button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
