'use client'

import React, { useRef, useState } from 'react'

export type Shot = { src: string; width: number; height: number; name: string }
type Offer = { email: string; phone: { label: string; href: string } }

const STEP = 24
const mail = (email: string, s: Shot) =>
  `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă: ${s.name}`)}&body=${encodeURIComponent(`Bună ziua,\n\nMă interesează un model ca în fotografia „${s.name}”:\n${s.src}\n\n`)}`

/** Uncropped photos in rows of equal height, 24 at a time. Each opens enlarged in a <dialog> with buttons,
 *  arrow keys and Escape. With `offer`, the enlarged photo has a prepared e-mail that names the model. */
export function Gallery({ shots, offer }: { shots: Shot[]; offer?: Offer }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const [shown, setShown] = useState(STEP)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + shots.length) % shots.length)
  const current = at === null ? null : shots[at]!
  const left = shots.length - shown

  return (
    <>
      <ul className="gallery" ref={list}>
        {shots.map((s, n) => (
          <li hidden={n >= shown} key={s.src} style={{ '--r': (s.width / s.height).toFixed(3) } as React.CSSProperties}>
            <button
              aria-haspopup="dialog"
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" decoding="async" height={s.height} loading="lazy" src={s.src} width={s.width} />
              <span className="sr">Măriți fotografia: </span>
              <span className="shot-name">{s.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {left > 0 && (
        <p className="more">
          <button
            className="btn btn-line"
            onClick={() => {
              const next = shown
              setShown(shown + STEP)
              requestAnimationFrame(() => list.current?.children[next]?.querySelector('button')?.focus({ preventScroll: true }))
            }}
            type="button"
          >
            Arată încă {left === 1 ? 'o fotografie' : left < 20 ? `${left} fotografii` : `${Math.min(STEP, left)} de fotografii`}
          </button>
          <span aria-live="polite">
            Fotografii afișate: {shown} din {shots.length}
          </span>
        </p>
      )}
      <dialog
        aria-label="Fotografie mărită"
        className="lightbox"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        ref={dialog}
      >
        {current && (
          <>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={current.name} height={current.height} key={current.src} src={current.src} width={current.width} />
              <figcaption aria-live="polite">
                <strong>{current.name}</strong> <span className="count">{at! + 1} din {shots.length}</span>
              </figcaption>
            </figure>
            <div className="lightbox-bar">
              <button aria-label="Fotografia anterioară" className="btn btn-line" onClick={() => move(-1)} type="button">←</button>
              <button aria-label="Fotografia următoare" className="btn btn-line" onClick={() => move(1)} type="button">→</button>
              <button className="btn btn-line" onClick={() => dialog.current?.close()} type="button">Închide</button>
            </div>
            {offer && (
              <p className="lightbox-offer">
                <a className="btn" href={mail(offer.email, current)}>Cere ofertă pentru acest model</a>
                <span>
                  sau sunați la <a href={offer.phone.href}>{offer.phone.label}</a>
                </span>
              </p>
            )}
          </>
        )}
      </dialog>
    </>
  )
}
