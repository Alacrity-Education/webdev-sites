import React from 'react'

import type { Img } from '@/components/site/content'
import { type Common, Section } from '@/components/site/ui'

import { GalleryGrid } from './GalleryGrid'

/** Photographs that open larger, in place. */
export const Gallery: React.FC<Common & { images: Img[] }> = ({ images, ...rest }) => (
  <Section {...rest}>
    <GalleryGrid images={images} name={rest.heading ?? 'Galerie'} />
  </Section>
)
