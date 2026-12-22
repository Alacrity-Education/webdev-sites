import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const PhotoGrid: React.FC<{ items: Photo[]; size?: 'small' }> = ({ items, size }) => (
  <ul className={`photos${size ? ` photos-${size}` : ''}`} data-count={items.length}>
    {items.map(({ image, caption, focus }) => (
      <li key={image.id}>
        <figure>
          <Picture focus={focus} media={image} />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      </li>
    ))}
  </ul>
)

/** Photos in a row. `size: "small"` keeps the smallest published files near their own size. */
export const Gallery: React.FC<SectionProps & { items: Photo[]; small?: Photo[]; note?: string }> = ({ items, small, note, ...section }) => (
  <Section {...section}>
    <PhotoGrid items={items} />
    {small && <PhotoGrid items={small} size="small" />}
    {note && (
      <p className="fine">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
