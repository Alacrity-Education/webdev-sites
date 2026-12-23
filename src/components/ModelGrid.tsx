'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media, Model } from '@/types'
import { A } from './Md'

/**
 * The shoes, one card each. A card shows the lower half of the company's photo; the whole photo,
 * with both views, opens in a dialog. Without JavaScript the card is a plain link to the photo.
 */
export const ModelGrid: React.FC<{ models: Model[]; email: string; phone: string; tel: string }> = ({ models, email, phone, tel }) => {
  const shown = models.filter((m): m is Model & { image: Media } => !!m.image)
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + shown.length) % shown.length))
  const m = at === null ? null : shown[at]!

  return (
    <>
      <ul className="models">
        {models.map((p) => (
          <li key={p.code}>
            {p.image ? (
              <a
                className={p.zoom ? 'model model-zoom' : 'model'}
                href={p.image.url}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setAt(shown.findIndex((s) => s.code === p.code))
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
                <span className="model-text">
                  <strong>{p.code}</strong> <span>{p.note}</span>
                </span>
                <span className="sr">, vedeți fotografia mare</span>
              </a>
            ) : (
              <div className="model model-empty">
                <p>
                  Fotografie de completat.
                  <br />
                  <a href={tel}>Întrebați la {phone}</a>
                </p>
                <span className="model-text">
                  <strong>{p.code}</strong>
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={`Modelul ${m.code}`}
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
            <img alt={m.image.alt} height={m.image.height} key={m.code} src={m.image.url} width={m.image.width} />
            <div className="viewer-side">
              <div aria-live="polite">
                <p className="viewer-code">{m.code}</p>
                <p>{m.note}</p>
              </div>
              <ul>
                <li>
                  <a href={`mailto:${email}?subject=${encodeURIComponent(`Modelul ${m.code}`)}`}>Întrebați prin e-mail</a>
                </li>
                <li>
                  <a href={tel}>Sunați la {phone}</a>
                </li>
                <li>
                  <A href={m.page}>Pagina modelului pe ortodac.ro</A>
                </li>
              </ul>
              <div className="viewer-buttons">
                <button onClick={() => step(-1)} type="button">
                  Anterior
                </button>
                <button onClick={() => step(1)} type="button">
                  Următor
                </button>
                <button onClick={() => dialog.current?.close()} type="button">
                  Închide
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
