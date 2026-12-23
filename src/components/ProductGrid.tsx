import React from 'react'
import type { Product } from '@/types'
import { A, joined } from './Md'
import { Picture } from './Picture'

/** The one card of the site: photo, name, at most one line. With `href` the whole card is a link. */
export const ProductGrid: React.FC<{ items: Product[]; level?: 3 | 4; wide?: boolean }> = ({ items, level = 3, wide }) => {
  const Name = level === 4 ? 'h4' : 'h3'
  return (
    <ul className={`tiles${wide ? ' tiles-wide' : ''}`}>
      {items.map((i) => {
        const inside = (
          <>
            <div className={`shot${i.fit ? ' shot-whole' : ''}`}>
              <Picture media={i.image} sizes={wide ? '(max-width: 40rem) 92vw, 38rem' : '(max-width: 40rem) 46vw, (max-width: 64rem) 30vw, 17.5rem'} />
            </div>
            <Name>{joined(i.name)}</Name>
            {i.text && <p>{joined(i.text)}</p>}
          </>
        )
        return (
          <li key={i.name}>
            {i.href ? (
              <A className="tile" href={i.href}>
                {inside}
              </A>
            ) : (
              <div className="tile">{inside}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
