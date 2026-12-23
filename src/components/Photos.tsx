'use client'
import React, { useRef, useState } from 'react'
import type { Shot } from '@/types'

/** A grid of photos; each opens larger in a dialog. Arrows and Escape work there. */
export function Photos({ items, drawing, small }: { items: Shot[]; drawing?: boolean; small?: boolean }) {
  const box = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(0)
  const go = (d: number) => setAt((i) => (i + d + items.length) % items.length)
  const now = items[at]!
  return (
    <>
      <ul className={`photos${drawing ? ' drawing' : ''}${small ? ' small-photos' : ''}`}>
        {items.map((s, i) => (
          <li key={s.image.id}>
            <button
              aria-label={`Măriți fotografia: ${s.caption ?? s.image.alt}`}
              onClick={() => {
                setAt(i)
                box.current?.showModal()
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={s.image.alt} decoding="async" height={s.image.height} loading="lazy" src={s.image.url} width={s.image.width} />
            </button>
            {s.caption && <span className="caption">{s.caption}</span>}
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Fotografie mărită"
        className="zoom"
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        ref={box}
      >
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={now.image.alt} height={now.image.height} loading="lazy" src={now.image.url} width={now.image.width} />
          <p aria-live="polite">{now.caption ?? now.image.alt}</p>
          <p className="zoom-nav">
            {items.length > 1 && (
              <>
                <button className="btn btn-line" onClick={() => go(-1)} type="button">
                  Înapoi
                </button>
                <span>
                  {at + 1} din {items.length}
                </span>
                <button className="btn btn-line" onClick={() => go(1)} type="button">
                  Înainte
                </button>
              </>
            )}
            <button autoFocus className="btn" onClick={() => box.current?.close()} type="button">
              Închide
            </button>
          </p>
        </div>
      </dialog>
    </>
  )
}
