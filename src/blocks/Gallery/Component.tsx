import React from 'react'
import type { Media } from '@/types'
import { Figure } from '@/components/Picture'
import { Section, type SectionProps } from '../Section/Component'

export const GalleryBlock: React.FC<SectionProps & { images: { media: Media; caption: string }[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {images.map((i) => (
        <Figure key={i.media.id} media={i.media} caption={i.caption} sizes="(min-width: 900px) 33vw, 50vw" />
      ))}
    </div>
  </Section>
)
