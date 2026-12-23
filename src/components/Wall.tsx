'use client'

import Link from 'next/link'
import React, { useRef, useState } from 'react'
import type { Photo } from '@/types'

const Tile: React.FC<{ photo: Photo }> = ({ photo: { image, code } }) => (
  <>
    <span className="code">{code}</span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" decoding="async" height={image.height} loading="lazy" src={image.url} width={image.width} />
  </>
)

/** Parts laid out side by side, each with the code the company gives it. `link`: a tile leads to its place
 *  in the portfolio; otherwise it opens the company's full photo in a <dialog> (buttons, arrow keys, Escape). */
export function Wall({ photos, link }: { photos: Photo[]; link?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  if (link)
    return (
      <ul className="wall">
        {photos.map((p) => (
          <li key={p.code}>
            <Link href={`/portofoliu#${p.code.toLowerCase()}`}>
              <Tile photo={p} />
              <span className="caption">{p.caption}</span>
            </Link>
          </li>
        ))}
      </ul>
    )
  return (
    <>
      <ul className="wall">
        {photos.map((p, n) => (
          <li id={p.code.toLowerCase()} key={p.code}>
            <button
              onClick={() => {
                setAt(n)
                dialog.current?.showModal()
              }}
              type="button"
            >
              <Tile photo={p} />
              <span className="caption">{p.caption}</span>
              <span className="sr">. Măriți fotografia</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label="Fotografie mărită"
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
            <img alt={current.image.alt} key={current.code} {...(current.image.full ? { src: current.image.full.url, width: current.image.full.width, height: current.image.full.height } : { src: current.image.url })} />
            <figcaption aria-live="polite">
              <strong>{current.code}</strong> {current.caption}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button className="btn btn-line" onClick={() => move(-1)} type="button">Înapoi</button>
          <button className="btn btn-line" onClick={() => move(1)} type="button">Înainte</button>
          <button className="btn" onClick={() => dialog.current?.close()} type="button">Închide</button>
        </div>
      </dialog>
    </>
  )
}
