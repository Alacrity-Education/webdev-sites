import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** The gallery: two columns of photos with captions. */
export const Photos: React.FC<{ items: { image: Media; focus?: string; caption: string }[] }> = ({ items }) => (
  <section className="band">
    <ul className="wrap photos">
      {items.map(({ image, focus, caption }, i) => (
        <li key={image.id}>
          <figure>
            <Picture focus={focus} media={image} priority={i < 2} sizes="(max-width: 640px) 100vw, 590px" />
            <figcaption>{joined(caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </section>
)
