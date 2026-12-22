import React from 'react'

import { Card } from './Card'
import type { PhotoDoc } from '@/components/Photo'
import { Section } from './shared'

/** The school's own rooms. */
export const Rooms: React.FC<{
  title: string
  text?: string
  photos: { image: PhotoDoc; caption: string }[]
}> = ({ title, text, photos }) => (
  <Section title={title} text={text}>
    <ul className="cards">
      {photos.map((p) => (
        <Card
          key={p.image.id}
          title={p.caption}
          image={p.image}
          sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
        />
      ))}
    </ul>
  </Section>
)
