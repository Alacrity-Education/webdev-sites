'use client'
import React, { useRef, useState } from 'react'
import type { Media } from '@/types'

/** Photographs in a grid; each opens larger, with arrows, arrow keys and Escape. */
export const Gallery: React.FC<{ photos: Media[] }> = ({ photos }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(0)
  const go = (by: number) => setAt((i) => (i + by + photos.length) % photos.length)
  const many = photos.length > 1
  const big = photos[at]!
  return (
    <>
      {/* A single small photograph is not enlarged past its own size. */}
      <ul
        className={many ? (photos.length > 4 ? 'gallery gallery-many' : 'gallery') : 'gallery gallery-one'}
        style={many ? undefined : { maxWidth: Math.min(photos[0]!.width, 768) }}
      >
        {photos.map((m, i) => (
          <li key={m.id}>
            <button
              onClick={() => {
                setAt(i)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <span className="sr">Măriți imaginea: </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={m.alt} height={m.height} loading="lazy" src={m.url} width={m.width} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Imagine mărită"
        className="viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(e) => {
          if (many && e.key === 'ArrowRight') go(1)
          if (many && e.key === 'ArrowLeft') go(-1)
        }}
        ref={dialog}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={big.height} loading="lazy" src={big.url} width={big.width} />
        <p aria-live="polite">
          {big.alt}
          {many && (
            <span className="viewer-count">
              {at + 1} din {photos.length}
            </span>
          )}
        </p>
        <div className="viewer-bar">
          {many && (
            <>
              <button className="btn btn-line" onClick={() => go(-1)} type="button">
                Înapoi
              </button>
              <button className="btn btn-line" onClick={() => go(1)} type="button">
                Înainte
              </button>
            </>
          )}
          <button className="btn" onClick={() => dialog.current?.close()} type="button">
            Închide
          </button>
        </div>
      </dialog>
    </>
  )
}
