'use client'
import { useRef, useState } from 'react'

import type { Photo } from '@content/photos'

const caption = (p: Photo) => (p.year ? `${p.alt} (${p.year})` : p.alt)

/** Photo grid; a click opens the photo large, with the arrow keys to move on. */
export function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((i) => (i === null ? i : (i + d + photos.length) % photos.length))
  const now = at === null ? null : photos[at]
  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={() => { setAt(i); dialog.current?.showModal() }}>
              <img src={p.url} width={p.width} height={p.height} alt={p.alt} style={{ objectPosition: p.focus }} loading="lazy" />
              <span className="sr">, mărește fotografia</span>
            </button>
            {p.year && <span className="year">{p.year}</span>}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={label}
        onClose={() => setAt(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {now && (
          <div>
            <img key={now.id} src={now.url} width={now.width} height={now.height} alt={now.alt} />
            <p aria-live="polite">{caption(now)}</p>
            <div className="viewer-bar">
              <button type="button" onClick={() => move(-1)}>Înapoi</button>
              <span>{at! + 1} din {photos.length}</span>
              <button type="button" onClick={() => move(1)}>Înainte</button>
              <button type="button" onClick={() => dialog.current?.close()}>Închide</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
