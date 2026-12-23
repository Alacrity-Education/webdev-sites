'use client'
import React, { useEffect, useRef } from 'react'
import type { Model } from '@/types'
import { AddButton } from './AddButton'

/** One model at full size, with previous and next. Arrow keys and Escape work too. */
export const Viewer: React.FC<{ items: Model[]; kind: string; at: number | null; setAt: (n: number | null) => void }> = ({ items, kind, at, setAt }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = at !== null
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  if (at === null) return null
  const m = items[at]!
  const step = (n: number) => setAt((at + n + items.length) % items.length)
  return (
    <dialog
      aria-label={m.name}
      className="viewer"
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onClose={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      ref={dialog}
    >
      <div className="viewer-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={m.image.alt} height={m.image.height} key={m.id} src={m.image.url} width={m.image.width} />
        <div className="viewer-bar">
          <p aria-live="polite">
            <strong>{m.name}</strong>{' '}
            <span className="viewer-count">
              {at + 1} din {items.length}
            </span>
          </p>
          <div className="viewer-buttons">
            <AddButton id={m.id} label={requestLabel(kind, m.name)} photo={m.image.url} />
            {items.length > 1 && (
              <>
                <button onClick={() => step(-1)} type="button">
                  Înapoi
                </button>
                <button onClick={() => step(1)} type="button">
                  Înainte
                </button>
              </>
            )}
            <button onClick={() => dialog.current?.close()} type="button">
              Închide
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

/** "Mâner" + "Model 4" → "Mâner, Model 4"; "Sicriu" + "Sicriu fag" stays "Sicriu fag". */
export const requestLabel = (kind: string, name: string) => (name.toLowerCase().startsWith(kind.toLowerCase()) ? name : `${kind}, ${name}`)
