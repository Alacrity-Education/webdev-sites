'use client'
import React, { useEffect, useRef, useState } from 'react'
import { T, type Lang } from '@/site/strings'
import type { Media } from '@/types'
import { Picture } from './Picture'

/**
 * Photos or floor plans that open full size in a dialog with previous and next.
 * Without JavaScript each is a plain link to the file.
 */
export const Photos: React.FC<{ images: Media[]; lang: Lang; plans?: boolean; captions?: boolean }> = ({ images, lang, plans, captions }) => {
  const viewer = useViewer(images, lang)
  return (
    <>
      <ul className={plans ? 'photos plans' : 'photos'}>
        {images.map((p, i) => (
          <li key={p.id}>
            <a href={p.url} onClick={viewer.open(i)}>
              <Picture media={plans || captions ? { ...p, alt: '' } : p} />
              {plans || captions ? <span className="plan-name">{p.alt}</span> : <span className="sr">, {T[lang].viewer.open}</span>}
            </a>
          </li>
        ))}
      </ul>
      {viewer.dialog}
    </>
  )
}

function useViewer(images: Media[], lang: Lang) {
  const t = T[lang].viewer
  const [at, setAt] = useState<number | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  const shown = at !== null
  useEffect(() => {
    if (shown) ref.current?.showModal()
  }, [shown])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + images.length) % images.length))
  const m = at === null ? null : images[at]!
  const open = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setAt(i)
  }
  const dialog = m && (
    <dialog
      aria-label={m.alt}
      className="viewer"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onClose={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      ref={ref}
    >
      <div className="viewer-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={m.alt} height={m.height} key={m.id} src={m.url} width={m.width} />
        <div className="viewer-bar">
          <p aria-live="polite">
            {m.alt}{' '}
            {images.length > 1 && (
              <span className="viewer-count">
                {at! + 1} {t.of} {images.length}
              </span>
            )}
          </p>
          <div className="viewer-buttons">
            <a className="btn btn-line" href={m.url}>
              {t.full}
            </a>
            {images.length > 1 && (
              <>
                <button className="btn btn-line" onClick={() => step(-1)} type="button">
                  {t.prev}
                </button>
                <button className="btn btn-line" onClick={() => step(1)} type="button">
                  {t.next}
                </button>
              </>
            )}
            <button className="btn" onClick={() => ref.current?.close()} type="button">
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
  return { open, dialog }
}
