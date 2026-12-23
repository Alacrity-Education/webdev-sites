'use client'
import { useRef, useState } from 'react'

import { full, srcSet, type Photo } from '@content/photos'

/** Grid of photographs; each opens in a full-screen dialog with previous and next. */
export function Gallery({ groups }: { groups: { title: string; items: Photo[] }[] }) {
  const all = groups.flatMap((g) => g.items)
  const box = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const shown = at === null ? null : all[at]
  const go = (step: number) => setAt((i) => (i === null ? i : (i + step + all.length) % all.length))

  return (
    <>
      {groups.map((g) => (
        <section key={g.title} className="gallery">
          <h2>{g.title}</h2>
          <ul className="shots">
            {g.items.map((p, i) => {
              const wide = i === 0 && g.items.length % 2 === 1
              return (
              <li key={p.n} className={wide ? 'wide' : undefined}>
                <button
                  type="button"
                  aria-label={`Mărește fotografia: ${p.alt}`}
                  onClick={() => {
                    setAt(all.indexOf(p))
                    box.current?.showModal()
                  }}
                >
                  <img src={full(p)} srcSet={srcSet(p)} sizes={wide ? '(max-width: 760px) 100vw, 620px' : '(max-width: 760px) 50vw, 300px'} width={p.width} height={p.height} alt={p.alt} loading="lazy" />
                </button>
              </li>
              )
            })}
          </ul>
        </section>
      ))}
      <dialog
        ref={box}
        className="box"
        aria-label="Fotografie mărită"
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
      >
        {shown && at !== null && (
          <>
            <figure>
              <img key={shown.n} src={full(shown)} width={shown.width} height={shown.height} alt={shown.alt} />
              <figcaption aria-live="polite">{shown.alt} <span className="nowrap">({at + 1} din {all.length})</span></figcaption>
            </figure>
            <p className="box-bar">
              <button type="button" onClick={() => go(-1)}>Înapoi</button>
              <button type="button" onClick={() => go(1)}>Înainte</button>
              <button type="button" onClick={() => box.current?.close()}>Închide</button>
            </p>
          </>
        )}
      </dialog>
    </>
  )
}
