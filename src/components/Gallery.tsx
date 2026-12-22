'use client'

import { useRef, useState } from 'react'

import type { Img } from '@/site/data'

/** Miniaturi care se deschid într-un <dialog>; merg săgețile și Escape. */
export function Gallery({ images, captions }: { images: Img[]; captions?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState<number | null>(null)
  const move = (d: number) => setI((n) => ((n ?? 0) + d + images.length) % images.length)
  const current = i === null ? null : images[i]!

  return (
    <>
      <ul className="gallery">
        {images.map((m, n) => (
          <li key={m.id}>
            <button
              type="button"
              aria-label={`Mărește fotografia: ${m.alt}`}
              onClick={() => {
                setI(n)
                dialog.current?.showModal()
              }}
            >
              <img src={m.url} alt="" width={m.width} height={m.height} loading="lazy" style={{ objectPosition: m.focus }} />
            </button>
            {captions && <p className="note" aria-hidden="true">{m.alt}</p>}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Fotografie mărită"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {current && (
          <figure>
            <img src={current.url} alt={current.alt} width={current.width} height={current.height} />
            <figcaption aria-live="polite">
              {current.alt} ({i! + 1} din {images.length})
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button type="button" className="btn btn-line" onClick={() => move(-1)}>Înapoi</button>
          <button type="button" className="btn btn-line" onClick={() => move(1)}>Înainte</button>
          <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>Închide</button>
        </div>
      </dialog>
    </>
  )
}
