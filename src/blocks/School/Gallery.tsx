import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Section } from './shared'

/** Photographs in their own shape, with what can be seen in them. */
export const Gallery: React.FC<{ photos: { image: PhotoDoc; caption: string }[] }> = ({ photos }) => (
  <Section>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.image.id}>
          <figure>
            <Photo
              media={p.image}
              sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
            />
            <figcaption>{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
