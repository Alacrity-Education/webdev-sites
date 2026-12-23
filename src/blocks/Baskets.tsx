import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** Gift baskets: a large photo and the list of what was in each. */
export const Baskets: React.FC<{ title: string; items: { name: string; image: Media; content: string[] }[] }> = ({ title, items }) => (
  <section className="band">
    <h2 className="sr">{title}</h2>
    <ul className="wrap baskets">
      {items.map((b) => (
        <li key={b.name}>
          <Picture media={b.image} sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 48vw, 100vw" />
          <h3>{b.name}</h3>
          <ul>
            {b.content.map((c) => (
              <li key={c}>{joined(c)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
)
