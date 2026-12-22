import React from 'react'
import type { Shape } from '@/types'

/** The counties of Romania; those with partners are tinted. For the mouse only: a list of counties stands beside it. */
export function CountyMap({ shapes, withDealers, current, onPick }: { shapes: Shape[]; withDealers: string[]; current?: string | null; onPick?: (slug: string) => void }) {
  return (
    <svg aria-hidden="true" className="map" viewBox="0 0 1000 713">
      {shapes.map((s) => (
        <a
          className={`${withDealers.includes(s.slug) ? 'has' : 'none'}${current === s.slug ? ' on' : ''}`}
          href={`/parteneri#${s.slug}`}
          key={s.slug}
          onClick={
            onPick &&
            ((e) => {
              e.preventDefault()
              onPick(s.slug)
            })
          }
          tabIndex={-1}
        >
          <title>{s.name}</title>
          <path d={s.d} />
        </a>
      ))}
    </svg>
  )
}
