'use client'
import React, { useRef, useState } from 'react'
import type { Img } from './types'

/** Objects with their labels; each opens larger in a <dialog>. Arrows and Escape work. */
export const Gallery: React.FC<{ items: Img[] }> = ({ items }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const move = (d: number) => setI((n) => (n + d + items.length) % items.length)
  const current = items[i]!
  return (
    <>
      <ul className="gallery" data-count={items.length}>
        {items.map((m, n) => (
          <li key={m.id}>
            <button
              type="button"
              aria-label={`Mărește imaginea: ${m.alt}`}
              onClick={() => {
                setI(n)
                dialog.current?.showModal()
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.url}
                alt=""
                width={m.width}
                height={m.height}
                loading="lazy"
                className={m.ground ? 'is-whole is-photo' : m.whole ? 'is-whole' : undefined}
                style={{ objectPosition: m.focus, background: m.ground }}
              />
            </button>
            <p>{m.alt}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Imagine mărită"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.url} alt={current.alt} width={current.width} height={current.height} loading="lazy" />
          <figcaption aria-live="polite">
            {current.alt} ({i + 1} din {items.length})
          </figcaption>
        </figure>
        <div className="actions">
          <button type="button" className="button" onClick={() => move(-1)}>
            Înapoi
          </button>
          <button type="button" className="button" onClick={() => move(1)}>
            Înainte
          </button>
          <button type="button" className="button" onClick={() => dialog.current?.close()}>
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
