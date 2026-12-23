'use client'

import React, { useRef, useState } from 'react'
import type { Media } from '@/types'

/** Photos from 700 px up may grow by a quarter to fill a row, smaller ones not at all. */
const room = (p: Media) => (p.width >= 700 ? 1.25 : 1)

/** Splits the photos, in order, into rows whose widths add up to about `target` times their height. */
const inRows = (photos: Media[], target: number, lead?: boolean): number[][] => {
  const r = photos.map((p) => p.width / p.height)
  const from = lead && photos.length > 1 && photos[0]!.width > 700 ? 1 : 0
  const best: { cost: number; rows: number[][] }[] = [{ cost: 0, rows: from ? [[0]] : [] }]
  for (let end = from + 1; end <= r.length; end++) {
    let sum = 0
    let row: number[] = []
    let win = { cost: Infinity, rows: [] as number[][] }
    for (let start = end - 1; start >= from; start--) {
      sum += r[start]!
      row = [start, ...row]
      const before = best[start - from]!
      const cost = before.cost + (sum - target) ** 2
      if (cost < win.cost) win = { cost, rows: [...before.rows, row] }
    }
    best[end - from] = win
  }
  return best.at(-1)!.rows
}

/** Photos in rows of equal height, uncropped and never larger than their file. They open enlarged
 *  in a <dialog>, with buttons, arrow keys and Escape. `wide`: the gallery has the page's full width;
 *  otherwise it stands beside text and its first photo gets a row of its own. */
export function Gallery({ photos, wide }: { photos: Media[]; wide?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((n) => ((n ?? 0) + d + photos.length) % photos.length)
  const current = at === null ? null : photos[at]!

  return (
    <>
      <div className="gallery">
        {inRows(photos, wide ? 5 : 3, !wide).map((row) => {
          const ratio = row.reduce((sum, n) => sum + photos[n]!.width / photos[n]!.height, 0)
          const height = Math.min(...row.map((n) => photos[n]!.height * room(photos[n]!)), row.length > 1 || ratio < 1 ? 380 : 565)
          return (
            <div className="gallery-row" key={row[0]} style={{ '--max': `${Math.round(ratio * height)}px` } as React.CSSProperties}>
              {row.map((n) => {
                const p = photos[n]!
                return (
                  <div key={p.id} style={{ '--r': (p.width / p.height).toFixed(3), '--w': `${p.width * room(p)}px` } as React.CSSProperties}>
                    <button
                      onClick={() => {
                        setAt(n)
                        dialog.current?.showModal()
                      }}
                      type="button"
                    >
                      <span className="sr">Mărește fotografia: </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt={p.alt} decoding="async" height={p.height} loading="lazy" src={p.url} width={p.width} />
                    </button>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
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
            <img alt="" height={current.height} key={current.id} src={current.url} width={current.width} />
            <figcaption aria-live="polite">
              {current.alt}
              {photos.length > 1 && <span className="muted"> ({at! + 1} din {photos.length})</span>}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          {photos.length > 1 && (
            <>
              <button className="btn btn-line" onClick={() => move(-1)} type="button">Înapoi</button>
              <button className="btn btn-line" onClick={() => move(1)} type="button">Înainte</button>
            </>
          )}
          <button className="btn" onClick={() => dialog.current?.close()} type="button">Închide</button>
        </div>
      </dialog>
    </>
  )
}
