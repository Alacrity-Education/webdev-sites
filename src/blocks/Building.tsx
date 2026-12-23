'use client'
import React, { useEffect, useState } from 'react'

type Item = { n: number; name: string; text?: string; rating?: string; at: [number, number][] }

/** Size of the part of the drawing that is shown; the numbers' places are in its pixels. */
const W = 638
const H = 527

/**
 * The numbered building. Pointing at a number, or at a row of the list, marks both and explains the number
 * under the drawing. The list beside it holds the same text, so the spots are left out for keyboards and screen readers.
 */
export function Building({ items, label, pick, children }: { items: Item[]; label: string; pick: string; children: React.ReactNode }) {
  const [on, setOn] = useState<number | null>(null)
  const item = items.find((i) => i.n === on)

  useEffect(() => {
    const over = (e: Event) => {
      const row = (e.target as Element).closest?.('[data-system]')
      if (row) setOn(Number(row.getAttribute('data-system')))
    }
    const hash = () => {
      const m = /^#s(\d+)$/.exec(location.hash)
      if (m) setOn(Number(m[1]))
    }
    hash()
    document.addEventListener('pointerover', over)
    addEventListener('hashchange', hash)
    return () => {
      document.removeEventListener('pointerover', over)
      removeEventListener('hashchange', hash)
    }
  }, [])
  useEffect(() => {
    document.querySelectorAll('[data-system]').forEach((r) => r.toggleAttribute('data-on', r.getAttribute('data-system') === String(on)))
  }, [on])

  /** The numbers are too small and too close for a finger, so a tap counts for the nearest one. */
  const nearest = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * W
    const y = ((e.clientY - box.top) / box.height) * H
    const far = (i: Item) => Math.min(...i.at.map(([a, b]) => Math.hypot(a - x, b - y)))
    const best = items.reduce((a, b) => (far(b) < far(a) ? b : a))
    if (far(best) < 60) setOn(best.n)
  }

  return (
    <div aria-label={label} className="building" role="group">
      <div className="house" onClick={nearest}>
        {children}
        <div aria-hidden="true">
          {items.flatMap((i) =>
            i.at.map(([x, y], k) => (
              <button
                className="spot"
                data-on={i.n === on || undefined}
                key={`${i.n}-${k}`}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i.n)}
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                tabIndex={-1}
                type="button"
              />
            )),
          )}
        </div>
      </div>
      <p aria-hidden="true" className="caption">
        {item ? (
          <>
            <span className="num">{item.n}</span>
            <span>
              <strong>{item.name}</strong>
              {item.rating && ` (${item.rating})`}
              {item.text && <span className="caption-text">{item.text}</span>}
            </span>
          </>
        ) : (
          pick
        )}
      </p>
    </div>
  )
}
