'use client'
import React, { useEffect, useRef, useState } from 'react'
import { Drawing } from '@/components/Drawing'
import type { Media } from '@/types'

type Item = { slug: string; title: string; place: string; model: Media; section: Media }
type Strings = Record<
  'model' | 'section' | 'modelAlt' | 'sectionAlt' | 'open' | 'close' | 'prev' | 'next',
  string
>

/** The projects as cards. A card opens the 3D model and the section in a dialog. */
export const Gallery: React.FC<{ items: Item[]; heading: 'h2' | 'h3'; t: Strings }> = ({
  items,
  heading: H,
  t,
}) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const w = at === null ? null : items[at]!

  useEffect(() => {
    if (at !== null && !dialog.current?.open) dialog.current?.showModal()
    if (at !== null) dialog.current?.scrollTo(0, 0)
  }, [at])

  const step = (by: number) => setAt((i) => (i! + by + items.length) % items.length)

  return (
    <>
      <ul className="works">
        {items.map((i, n) => (
          <li id={i.slug} key={i.slug}>
            <div className="sheet">
              <Drawing alt={`${i.title}, ${i.place}: ${t.modelAlt}`} media={i.model} />
            </div>
            <H>
              <button onClick={() => setAt(n)} type="button">
                <span className="sr">{t.open} </span>
                {i.title}
                <span className="sr">, </span>
              </button>
            </H>
            <p>{i.place}</p>
          </li>
        ))}
      </ul>
      <dialog
        aria-labelledby="desene-titlu"
        className="viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        ref={dialog}
      >
        {w && (
          <div className="viewer-body">
            <div className="viewer-bar">
              <div aria-live="polite">
                <h2 id="desene-titlu">{w.title}</h2>
                <p>{w.place}</p>
              </div>
              <div className="viewer-nav">
                <button aria-label={t.prev} onClick={() => step(-1)} type="button">
                  <svg aria-hidden="true" height="20" viewBox="0 0 20 20" width="20">
                    <path d="M13 3l-7 7 7 7" />
                  </svg>
                </button>
                <button aria-label={t.next} onClick={() => step(1)} type="button">
                  <svg aria-hidden="true" height="20" viewBox="0 0 20 20" width="20">
                    <path d="M7 3l7 7-7 7" />
                  </svg>
                </button>
                <button onClick={() => dialog.current?.close()} type="button">
                  {t.close}
                </button>
              </div>
            </div>
            <div className="pair" key={w.slug}>
              <figure>
                <Drawing alt={`${w.title}, ${w.place}: ${t.modelAlt}`} eager media={w.model} />
                <figcaption>{t.model}</figcaption>
              </figure>
              <figure>
                <Drawing alt={`${w.title}, ${w.place}: ${t.sectionAlt}`} eager media={w.section} />
                <figcaption>{t.section}</figcaption>
              </figure>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
