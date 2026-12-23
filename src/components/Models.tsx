'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Media } from '@/types'
import { tel, whatsapp } from '@/utilities/siteMetadata'
import { Picture } from './Picture'

export type Model = { media: Media; price?: string; note?: string }

/** Furniture as photos with the model's name. Each opens large, with previous, next and a WhatsApp
 * message that already names the model. Without JavaScript a photo is a plain link. */
export const Models: React.FC<{ models: Model[]; phone: string; tall?: boolean }> = ({ models, phone, tall }) => {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + models.length) % models.length))
  const m = at === null ? null : models[at]!.media

  return (
    <>
      <ul className="models" data-tall={tall}>
        {models.map(({ media: p, price, note }, i) => (
          <li key={p.id}>
            <a
              href={p.url}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                setAt(i)
              }}
            >
              <span className="frame" data-whole={p.whole}>
                <Picture media={p} />
              </span>
              <span className="name">{p.name}</span>
              {price && <span className="price">{price}</span>}
              <span className="sr">, vedeți fotografia mare</span>
            </a>
            {note && <p className="note">{note}</p>}
          </li>
        ))}
      </ul>
      {m && (
        <dialog
          aria-label={m.name}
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
                <strong>{m.name}</strong>
                <span className="viewer-count">
                  {at! + 1} din {models.length}
                </span>
              </p>
              <div className="viewer-buttons">
                <a className="btn" href={whatsapp(phone, `Bună ziua! Sunt interesat de modelul ${m.name}: ${m.page}`)}>
                  Întrebați pe WhatsApp
                </a>
                <a className="btn btn-line" href={tel(phone)}>
                  Sunați {phone}
                </a>
              </div>
              <div className="viewer-buttons">
                <button onClick={() => step(-1)} type="button">
                  Înapoi
                </button>
                <button onClick={() => step(1)} type="button">
                  Înainte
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
