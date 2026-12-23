'use client'

import React, { useRef, useState } from 'react'
import type { Media } from '@/types'

export type Shot = { id: string; label: string; text?: string; sample?: boolean; image: Media; mail: string }

/** Models with a photo. A click enlarges it in a <dialog>, with buttons, arrow keys, Escape and a request for an offer. */
export function Gallery({ shots, phone, phoneHref, small }: { shots: Shot[]; phone: string; phoneHref: string; small?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + shots.length) % shots.length)
  const current = at === null ? null : shots[at]!

  return (
    <>
      <ul className={`gallery${small ? ' gallery-small' : ''}`}>
        {shots.map((p, n) => (
          <li id={p.id} key={p.id}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">Măriți fotografia: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={p.image.alt} decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            </button>
            <p>
              {p.sample ? <span>{p.label}</span> : <strong>{p.label}</strong>}
              {p.text && <span>{p.text}</span>}
            </p>
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Model mărit"
        className="lightbox"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        ref={dialog}
      >
        {current && (
          <figure>
            <div className="lightbox-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={current.image.alt} height={current.image.height} key={current.id} src={current.image.url} width={current.image.width} />
            </div>
            <figcaption aria-live="polite">
              {current.sample ? <span>{current.label}, mostră fără nume de model</span> : <strong>{current.label}</strong>}
              {current.text && <span>{current.text}</span>}
              <span className="muted">
                {at! + 1} din {shots.length}
              </span>
            </figcaption>
          </figure>
        )}
        {current && (
          <p className="lightbox-offer">
            <a href={current.mail}>Cereți ofertă prin e-mail</a>
            <a href={phoneHref}>Sunați: {phone}</a>
          </p>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">
            Înapoi
          </button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">
            Înainte
          </button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
