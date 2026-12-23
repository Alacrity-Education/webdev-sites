import React from 'react'
import { Picture } from '@/components/Picture'
import { joined } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** One picture at its own size, or a row of logos. */
export const Figure: React.FC<SectionProps & { images: Media[]; caption?: string }> = ({ images, caption, ...section }) => (
  <Section {...section}>
    <figure>
      <div className={images.length > 1 ? 'logos' : undefined}>
        {images.map((i) => (
          <Picture key={i.id} media={i} />
        ))}
      </div>
      {caption && <figcaption>{joined(caption)}</figcaption>}
    </figure>
  </Section>
)
