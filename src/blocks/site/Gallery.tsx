import React from 'react'

import type { Img } from '@/components/site/content'
import { type Common, Photo, Section } from '@/components/site/ui'

import { GalleryGrid } from './GalleryGrid'

/** Photographs that open larger, in place. A single one is shown whole, as it is. */
export const Gallery: React.FC<Common & { images: Img[] }> = ({ images, ...rest }) => (
  <Section {...rest}>
    {images.length > 1 ? (
      <GalleryGrid images={images} name={rest.heading ?? 'Galerie'} />
    ) : (
      images.map((image) => <Photo key={image.id} image={image} sizes="(min-width: 1240px) 1200px, 100vw" />)
    )}
  </Section>
)
