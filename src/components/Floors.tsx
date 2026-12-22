'use client'
import React from 'react'
import type { Media } from '@/types'
import { useViewer } from './Photos'

export type Floor = {
  name: string
  /** Built area in m², as published; it sets the width of the bar. */
  built: number
  height: string
  clear: string
  offices?: string
  /** Area published as free, in m². */
  free?: number
  freeNote?: string
  plan: Media
}

const m2 = (n: number) => `${n.toLocaleString('ro-RO', { minimumFractionDigits: n % 1 ? 2 : 0 })} m²`

/** The building in section: one bar per level, as wide as its built area, the free part in lime. Each opens its plan. */
export const Floors: React.FC<{ items: Floor[] }> = ({ items }) => {
  const viewer = useViewer(items.map((i) => i.plan))
  const most = Math.max(...items.map((i) => i.built))
  return (
    <>
      <ol className="floors">
        {items.map((f, i) => (
          <li className={f.name === 'Subsol' ? 'floor floor-under' : 'floor'} key={f.name}>
            <h3>{f.name}</h3>
            <span aria-hidden="true" className="floor-bar" style={{ width: `${(f.built / most) * 100}%` }}>
              {f.free && <span style={{ width: `${(f.free / f.built) * 100}%` }} />}
            </span>
            <p className="floor-facts">
              {f.free && (
                <span>
                  <strong>Liber: {m2(f.free)}</strong>, {f.freeNote}
                </span>
              )}
              <span>
                {m2(f.built)} construiți{f.offices && `, din care ${f.offices} birouri`}
              </span>
              <span>
                Înălțime {f.height}, liberă {f.clear}
              </span>
            </p>
            <a href={f.plan.url} onClick={viewer.open(i)}>
              Vedeți planul<span className="sr">, {f.name}</span>
            </a>
          </li>
        ))}
      </ol>
      {viewer.dialog}
    </>
  )
}
