'use client'

import React, { useRef, useState } from 'react'
import type { Contact, Model } from '@/types'
import { offerMail } from '@/utilities/mail'
import { joined } from './Md'

/** Products as pictures with their name. A picture opens enlarged in a <dialog>, with buttons, arrow keys and Escape;
 *  without JavaScript it is a plain link to the picture.
 *  `rows`: pictures side by side at one height, uncropped, so each row fills the width. */
export function Models({ models, rows, contact, level = 3 }: { models: Model[]; rows?: number[][]; contact: Contact; level?: 2 | 3 }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + models.length) % models.length)
  const current = at === null ? null : models[at]!
  const Name = `h${level}` as 'h2' | 'h3'

  const card = (m: Model) => (
    <li key={m.id} style={rows && ({ '--ratio': (m.image.width / m.image.height).toFixed(4) } as React.CSSProperties)}>
      <a
        className="shot"
        href={m.image.url}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return
          e.preventDefault()
          setAt(models.indexOf(m))
          dialog.current?.showModal()
        }}
      >
        <span className="sr">Măriți imaginea: </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={m.image.alt}
          className={!rows && !m.focus ? 'whole' : undefined}
          decoding="async"
          height={m.image.height}
          loading="lazy"
          src={m.image.url}
          style={m.focus ? { objectPosition: m.focus } : undefined}
          width={m.image.width}
        />
      </a>
      <Name>{joined(m.name)}</Name>
      <p className="seen">În imagine: {m.seen}.</p>
      <p>
        <a className="ask" href={offerMail(contact, m)}>
          Cereți ofertă<span className="sr"> pentru {m.name}</span>
        </a>
      </p>
    </li>
  )

  return (
    <>
      {rows ? (
        rows.map((ids, i) => (
          <ul className="row" key={i}>
            {ids.map((id) => card(models.find((m) => m.id === id)!))}
          </ul>
        ))
      ) : (
        <ul className={`cards cards-${models.length}`}>{models.map(card)}</ul>
      )}
      <dialog
        aria-label="Imagine mărită"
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={current.image.alt} height={current.image.height} key={current.id} src={current.image.url} width={current.image.width} />
            <figcaption aria-live="polite">
              {joined(current.name)}{' '}
              {models.length > 1 && (
                <span className="muted">
                  ({at! + 1} din {models.length})
                </span>
              )}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          {models.length > 1 && (
            <>
              <button className="btn btn-line" onClick={() => move(-1)} type="button">
                Înapoi
              </button>
              <button className="btn btn-line" onClick={() => move(1)} type="button">
                Înainte
              </button>
            </>
          )}
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închideți
          </button>
        </div>
      </dialog>
    </>
  )
}
